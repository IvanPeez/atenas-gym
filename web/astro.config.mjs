// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages: https://ivanpeez.github.io/atenas-gym/
  site: 'https://ivanpeez.github.io',
  base: '/atenas-gym',
  vite: {
    plugins: [tailwindcss()]
  }
});