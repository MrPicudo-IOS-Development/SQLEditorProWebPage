// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://sqleditorpro.com',
  trailingSlash: 'always',

  integrations: [
    sitemap({
      // La página 404 no debe aparecer en el sitemap.
      filter: (page) => !page.includes('/404'),
    }),
  ],

  // Fuentes descargadas en el build y servidas desde el propio dominio
  // (sin peticiones a Google Fonts desde el navegador del visitante).
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Fraunces',
      cssVariable: '--font-serif',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-sans',
      weights: ['400 600'],
      styles: ['normal'],
      fallbacks: ['-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: ['400 600'],
      styles: ['normal'],
      fallbacks: ['SF Mono', 'Consolas', 'monospace'],
    },
  ],
});
