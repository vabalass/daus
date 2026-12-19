// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Output stays the default 'static': every site page prerenders. Keystatic's
// admin routes (/keystatic, /api/keystatic) opt out with prerender: false and
// become the only Vercel function, which is why the adapter is needed.
export default defineConfig({
  adapter: vercel(),
  integrations: [react(), keystatic()],
});
