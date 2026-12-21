// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://myuhayashi.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
