import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { HOME_UPDATED } from './src/data/home/updated.ts';

export default defineConfig({
  site: 'https://cesarmoreno.dev',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  adapter: vercel({
    webAnalytics: { enabled: true },
    imagesConfig: { sizes: [320, 640, 1280] },
  }),
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/api/'),
      // Same form as the canonical URLs: no trailing slash except for the root.
      serialize: (item) => {
        const url = item.url.replace(/(\.dev\/.+)\/$/, '$1');
        const isHome = /\.dev\/(es)?$/.test(url);
        return { ...item, url, ...(isHome && { lastmod: HOME_UPDATED }) };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
