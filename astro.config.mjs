// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Output stays the default 'static': every site page prerenders. Keystatic's
// admin routes (/keystatic, /api/keystatic) opt out with prerender: false and
// become the only Vercel function, which is why the adapter is needed.
// Canonical base URL for link previews and canonical links (absolute og:image).
// Set SITE_URL once the domain is known; Vercel builds fall back to the
// project's production domain, local builds to a placeholder.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://daus.example');

export default defineConfig({
  site,
  adapter: vercel(),
  integrations: [react(), keystatic()],
  // LT at /, EN at /en/ (see src/lib/i18n.ts).
  i18n: {
    defaultLocale: 'lt',
    locales: ['lt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
