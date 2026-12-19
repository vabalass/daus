/**
 * Languages and addresses. Lithuanian is the default at /, English lives under
 * /en/ (Astro i18n, prefixDefaultLocale: false). Slugs are shared, so every
 * page has an equivalent in the other language. Safe for client scripts.
 */
import type { Lang } from './content';

/**
 * The one switch for the LT/EN toggle in the menu. Off until English texts
 * exist; the /en/ pages are built either way.
 */
export const SHOW_LANGUAGE_TOGGLE = false;

export const LANGS: readonly Lang[] = ['lt', 'en'];

export function toLang(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'lt';
}

/** Project list: "/" or "/en/". */
export function listPath(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}

/** Project page: "/projektai/<slug>/" or "/en/projects/<slug>/". */
export function projectPath(lang: Lang, slug: string): string {
  return lang === 'en' ? `/en/projects/${slug}/` : `/projektai/${slug}/`;
}

/** About page: "/apie/" or "/en/about/". */
export function aboutPath(lang: Lang): string {
  return lang === 'en' ? '/en/about/' : '/apie/';
}

/** The same page in the other language; the list for any other address. */
export function equivalentPath(pathname: string, lang: Lang): string {
  if (/^\/(?:apie|en\/about)\/?$/.test(pathname)) return aboutPath(lang);
  const slug = pathname.match(/^\/(?:projektai|en\/projects)\/([^/]+)\/?$/)?.[1];
  return slug ? projectPath(lang, slug) : listPath(lang);
}

export const ogLocale: Record<Lang, string> = { lt: 'lt_LT', en: 'en_US' };
