# Splinter website

A small Astro landing page and documentation site for the Splinter Wayland shell framework, including the provisional Shell Plugin Protocol (SPP) proposal.

## Development

Requires Node.js 24.

```sh
npm ci
npm run dev
npm run build
```

Docs are Markdown in `src/pages/docs/` and `src/pages/spp/`. The site is configured for GitHub Pages at `https://splinter-shell.github.io/website/`.

## Translations

English is the default language. Brazilian Portuguese and Spanish use the
`/pt-br/` and `/es/` URL prefixes, respectively.

Shared navigation and landing page copy live in `src/i18n/messages.ts`.
Translated documentation lives under `src/pages/pt-br/` and `src/pages/es/`.
Keep matching page paths across languages so the language selector and
alternate-language links resolve to the equivalent page.
