/** "+370 606 55205" -> "tel:+37060655205" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
