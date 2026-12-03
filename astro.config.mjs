// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://arisen-dev.github.io',
  base: '/jessi-web',
  vite: {
    plugins: [tailwindcss()]
  }
});