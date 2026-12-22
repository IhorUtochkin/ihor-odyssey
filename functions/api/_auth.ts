// Shared admin security.
// • The password lives only in the ADMIN_PASSWORD secret in Cloudflare (never in this code).
// • Lock-out: after 5 wrong passwords from one visitor (IP), that visitor is blocked for 15 minutes,
//   even if they then type the right password. A correct login clears the counter.
// • Fails closed: if the secret or the KV storage is missing, nobody can log in.
export interface Env { CONTENT: KVNamespace; ADMIN_PASSWORD: string }

export const MAX_TRIES = 5;
export const LOCK_SECONDS = 15 * 60;

type Lock = { fails: number; until: number };
type Check =
  | { ok: true }
  | { ok: false; status: 401 | 429 | 503; reason: 'wrong' | 'locked' | 'no-secret' | 'no-kv'; left?: number; retry?: number };

const enc = new TextEncoder();
const sha = async (s: string) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const hex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');

/** Why the admin can't be used here, or null when it is ready. */
export function notReady(env: Env): 'no-secret' | 'no-kv' | null {
  if (!env.ADMIN_PASSWORD) return 'no-secret';
  if (!env.CONTENT) return 'no-kv';
  return null;
}

/** The visitor's IP, hashed so no raw IP address is stored. */
async function lockKey(request: Request) {
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'unknown';
  return 'lock:' + hex(await sha('iu-admin-lock|' + ip)).slice(0, 32);
}

async function readLock(env: Env, key: string): Promise<Lock> {
  try { const v = await env.CONTENT.get<Lock>(key, 'json'); if (v && typeof v.fails === 'number') return v; } catch {}
  return { fails: 0, until: 0 };
}

/** Checks "Authorization: Bearer <password>" and applies the lock-out. */
export async function check(request: Request, env: Env): Promise<Check> {
  const nr = notReady(env);
  if (nr) return { ok: false, status: 503, reason: nr };

  const key = await lockKey(request);
  const now = Date.now();
  const lock = await readLock(env, key);
  if (lock.until > now) return { ok: false, status: 429, reason: 'locked', retry: Math.ceil((lock.until - now) / 1000) };

  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  // Compare hashes so the check takes the same time whatever the input.
  const [x, y] = await Promise.all([sha(given), sha(env.ADMIN_PASSWORD)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];

  if (diff === 0 && given.length > 0) {
    if (lock.fails) await env.CONTENT.delete(key);
    return { ok: true };
  }

  // Wrong password: count it. A lock that ran out starts a fresh count.
  const fails = (lock.until && lock.until <= now ? 0 : lock.fails) + 1;
  if (fails >= MAX_TRIES) {
    await env.CONTENT.put(key, JSON.stringify({ fails, until: now + LOCK_SECONDS * 1000 }), { expirationTtl: LOCK_SECONDS + 60 });
    return { ok: false, status: 429, reason: 'locked', retry: LOCK_SECONDS };
  }
  await env.CONTENT.put(key, JSON.stringify({ fails, until: 0 }), { expirationTtl: LOCK_SECONDS + 60 });
  return { ok: false, status: 401, reason: 'wrong', left: MAX_TRIES - fails };
}

/** A JSON answer for a failed check. */
export function deny(c: Exclude<Check, { ok: true }>) {
  const headers: Record<string, string> = { 'content-type': 'application/json', 'cache-control': 'no-store' };
  if (c.retry) headers['retry-after'] = String(c.retry);
  return new Response(JSON.stringify({ ok: false, reason: c.reason, left: c.left, retry: c.retry }), { status: c.status, headers });
}
