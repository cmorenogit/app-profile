import { describe, expect, it } from 'vitest';
import { preferredLang } from '../i18n/preference';

const origin = 'https://cesarmoreno.dev';
const visit = { acceptLanguage: null, referer: null, origin };

describe('preferredLang', () => {
  it('follows the browser on the first visit', () => {
    expect(preferredLang({ ...visit, acceptLanguage: 'es-PE,es;q=0.9' })).toBe('es');
    expect(preferredLang({ ...visit, acceptLanguage: 'en-US,es;q=0.5' })).toBe('en');
    expect(preferredLang(visit)).toBe('en');
  });

  it('respects an explicit choice over the browser', () => {
    expect(preferredLang({ ...visit, acceptLanguage: 'es', chosen: 'en' })).toBe('en');
    expect(preferredLang({ ...visit, acceptLanguage: 'en', chosen: 'es' })).toBe('es');
    expect(preferredLang({ ...visit, acceptLanguage: 'es', chosen: 'fr' })).toBe('es');
  });

  it('does not redirect navigation from inside the site', () => {
    const acceptLanguage = 'es';
    expect(preferredLang({ ...visit, acceptLanguage, referer: `${origin}/es` })).toBe('en');
    expect(preferredLang({ ...visit, acceptLanguage, referer: 'https://google.com/' })).toBe('es');
    expect(preferredLang({ ...visit, acceptLanguage, referer: 'not a url' })).toBe('es');
  });
});
