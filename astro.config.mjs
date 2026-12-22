import { defineConfig } from 'astro/config';

// Change `site` to your real domain when you deploy.
export default defineConfig({
  site: 'https://example.pages.dev',
  build: { inlineStylesheets: 'never', assets: 'assets', format: 'file' },
});
