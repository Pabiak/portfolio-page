// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://piotrlabiak.pl',
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  integrations: [sitemap(), icon({
    include: {
      tabler: [
        'arrow-up',
        'arrow-up-right',
        'arrow-right',
        'brand-github',
        'brand-linkedin',
        'mail',
        'menu-2',
        'x',
      ]
    }
  })],
});