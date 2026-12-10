import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kuo-liang-academic-homepage.vercel.app',
  integrations: [sitemap()],
});
