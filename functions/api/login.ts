import { authorised, type Env } from './_auth';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) =>
  (await authorised(request, env)) ? new Response('ok') : new Response('no', { status: 401 });
