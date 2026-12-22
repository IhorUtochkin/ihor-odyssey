import type { APIRoute } from 'astro';
import { missions, disciplines, log } from '../data/site';

// Lists every page for search engines. Set `site` in astro.config.mjs to your real domain.
export const GET: APIRoute = ({ site }) => {
  const base = (site?.href || 'https://example.pages.dev/').replace(/\/?$/, '/');
  const pages = ['', 'cv.html', ...missions.map((m) => `mission-${m.code.toLowerCase()}.html`), ...disciplines.map((d) => `field-${d.key}.html`), ...log.map((l) => `log-${l.slug}.html`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
};
