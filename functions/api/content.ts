import { authorised, type Env } from './_auth';

const KEY = 'content-v1';
const MAX = 20 * 1024 * 1024; // KV values can be up to 25 MB

// Anyone can read the saved edits (they are what the public site shows).
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const body = (await env.CONTENT.get(KEY)) || '{}';
  return new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
};

// Only the admin can change them.
export const onRequestPut: PagesFunction<Env> = async ({ request, env }) => {
  if (!(await authorised(request, env))) return new Response('unauthorised', { status: 401 });
  const text = await request.text();
  if (text.length > MAX) return new Response('too large', { status: 413 });
  try { const data = JSON.parse(text); if (!data || typeof data !== 'object' || !data.v) throw 0; } catch { return new Response('bad json', { status: 400 }); }
  await env.CONTENT.put(KEY, text);
  return new Response('saved');
};
