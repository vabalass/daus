import { getSiteSettings } from './content';

/**
 * Site settings for the header and footer (Lithuanian texts), read from the
 * Keystatic "Svetainės nustatymai" singleton. Loading it also loads and checks
 * all content (see content.ts), so every page fails the build on bad content.
 */
const settings = await getSiteSettings();

export const siteSettings = {
  description: settings.description.lt,
  email: settings.email,
  phone: settings.phone,
  address: settings.address,
};

/** "+370 606 55205" -> "tel:+37060655205" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
