import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://splinter-shell.github.io',
  base: '/website',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', { path: 'pt-br', codes: ['pt-BR'] }, 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
