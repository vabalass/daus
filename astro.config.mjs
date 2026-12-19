// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Output stays the default 'static': every site page prerenders. Keystatic's
// admin routes (added later) opt out with prerender: false and become the only
// Vercel function, which is why the adapter is set now.
export default defineConfig({
  adapter: vercel(),
});
