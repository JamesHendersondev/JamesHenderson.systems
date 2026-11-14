import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'en' | 'de')) {
    locale = routing.defaultLocale;
  }

  const activeLocale = locale as 'en' | 'de';

  const [site, navbar, footer, landing, axiom, sonderix, about, contact] = await Promise.all([
    import(`../../messages/${activeLocale}/site.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/navbar.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/footer.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/landing.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/axiom.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/sonderix.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/about.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/contact.json`).then((m) => m.default),
  ]);

  return {
    locale: activeLocale,
    messages: {
      site,
      navbar,
      footer,
      landing,
      axiom,
      sonderix,
      about,
      contact,
    },
  };
});
