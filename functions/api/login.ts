import { check, deny, notReady, type Env } from './_auth';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// GET: is the admin set up on this site? (Says nothing about the password.)
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const reason = notReady(env);
  return json({ admin: true, ready: !reason, reason });
};

// POST: try a password. 200 ok · 401 wrong (with tries left) · 429 locked · 503 not set up.
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const c = await check(request, env);
  return c.ok ? json({ ok: true }) : deny(c);
};
