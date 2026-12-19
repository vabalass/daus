/**
 * Site settings placeholders (studio description, contacts).
 * Hard-coded until the Keystatic "Site settings" singleton exists; then this
 * module should read from it and keep the same shape.
 */
export const siteSettings = {
  description: 'Audriaus Žalneravičiaus architektūros studija',
  email: 'minaprojektai@gmail.com',
  phone: '+370 606 55205',
  address: 'Aguonų g. 7, Vilnius',
};

/** "+370 606 55205" -> "tel:+37060655205" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
