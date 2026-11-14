import { notFound } from 'next/navigation';
import { locale as routeLocale } from 'next/root-params';
import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  let resolved = locale;

  if (!resolved) {
    const paramValue = await routeLocale();
    if (paramValue === undefined) {
      resolved = routing.defaultLocale;
    } else if (hasLocale(routing.locales, paramValue)) {
      resolved = paramValue;
    } else {
      notFound();
    }
  }

  const activeLocale = hasLocale(routing.locales, resolved) ? resolved : routing.defaultLocale;

  const [site, navbar, footer, landing, axiom, sonderix, about] = await Promise.all([
    import(`../../messages/${activeLocale}/site.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/navbar.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/footer.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/landing.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/axiom.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/sonderix.json`).then((m) => m.default),
    import(`../../messages/${activeLocale}/about.json`).then((m) => m.default),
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
    },
  };
});
