import { defineConfig } from 'astro/config';

// The site's real address (used for canonical links, social previews and the sitemap).
export default defineConfig({
  site: 'https://ihorutochkin.com',
  build: { inlineStylesheets: 'never', assets: 'assets', format: 'file' },
});
