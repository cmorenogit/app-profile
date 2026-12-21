import type { Lang } from './utils';

/** Set when the visitor uses the language switch. Holds only `en` or `es`. */
export const LANG_COOKIE = 'lang';

interface Visit {
  acceptLanguage: string | null;
  /** Value of the language cookie, if any. */
  chosen?: string;
  referer: string | null;
  origin: string;
}

/**
 * Language for a visit to an un-prefixed (English) route. An explicit choice wins,
 * then navigation from inside the site (never redirected), then the browser.
 */
export function preferredLang({ acceptLanguage, chosen, referer, origin }: Visit): Lang {
  if (chosen === 'en' || chosen === 'es') return chosen;
  if (referer && URL.canParse(referer) && new URL(referer).origin === origin) return 'en';
  return acceptLanguage?.trim().toLowerCase().startsWith('es') ? 'es' : 'en';
}
