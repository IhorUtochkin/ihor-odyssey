// Shared helper: checks "Authorization: Bearer <password>" against the ADMIN_PASSWORD secret.
export interface Env { CONTENT: KVNamespace; ADMIN_PASSWORD: string }

export async function authorised(request: Request, env: Env): Promise<boolean> {
  if (!env.ADMIN_PASSWORD) return false; // no secret set: admin is locked
  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  // Compare hashes so the check takes the same time whatever the input.
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(given)), crypto.subtle.digest('SHA-256', enc.encode(env.ADMIN_PASSWORD))]);
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}
