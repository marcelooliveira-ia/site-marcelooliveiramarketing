import { defineConfig } from 'astro/config';

// SITE_URL: endereço onde a versão é publicada (canonical, Open Graph e sitemap).
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
});
