import { defineMiddleware } from 'astro:middleware';
import { LANG_COOKIE, preferredLang } from '@/i18n/preference';
import { getLocalizedPath } from '@/i18n/utils';

/**
 * Language detection for un-prefixed (English) entry points: visitors who prefer
 * Spanish go to the `/es` equivalent, keeping the query string. Browsers keep the
 * hash on their own. The response depends on the visitor, so it declares `Vary`
 * and the redirect is never stored.
 *
 * Only routes rendered on demand (`prerender = false`) reach this at request time.
 */
const REDIRECTABLE_PATHS = new Set(['/', '/projects', '/projects/']);

export const onRequest = defineMiddleware(async ({ request, url, cookies }, next) => {
  if (!REDIRECTABLE_PATHS.has(url.pathname)) return next();

  const lang = preferredLang({
    acceptLanguage: request.headers.get('accept-language'),
    chosen: cookies.get(LANG_COOKIE)?.value,
    referer: request.headers.get('referer'),
    origin: url.origin,
  });

  if (lang === 'es') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: getLocalizedPath(url, 'es') + url.search,
        'Cache-Control': 'private, no-store',
        Vary: 'Accept-Language, Cookie',
      },
    });
  }

  const response = await next();
  response.headers.append('Vary', 'Accept-Language, Cookie');
  return response;
});
