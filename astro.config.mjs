import { defineConfig } from 'astro/config';

// SITE/BASE_PATH are set by the GitHub Pages workflow; defaults work for local dev.
export default defineConfig({
  site: process.env.SITE || 'https://nihal459.github.io',
  base: process.env.BASE_PATH || '/',
});
