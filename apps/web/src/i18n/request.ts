import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const [
    site,
    navbar,
    footer,
    landing,
    axiom,
    sonderix,
    about,
    contact,
    archive,
    admin,
    substrate,
    aiCommit,
    privacy,
  ] = await Promise.all([
    import(`../../messages/${locale}/site.json`).then((m) => m.default),
    import(`../../messages/${locale}/navbar.json`).then((m) => m.default),
    import(`../../messages/${locale}/footer.json`).then((m) => m.default),
    import(`../../messages/${locale}/landing.json`).then((m) => m.default),
    import(`../../messages/${locale}/axiom.json`).then((m) => m.default),
    import(`../../messages/${locale}/sonderix.json`).then((m) => m.default),
    import(`../../messages/${locale}/about.json`).then((m) => m.default),
    import(`../../messages/${locale}/contact.json`).then((m) => m.default),
    import(`../../messages/${locale}/archive.json`).then((m) => m.default),
    import(`../../messages/${locale}/admin.json`).then((m) => m.default),
    import(`../../messages/${locale}/substrate.json`).then((m) => m.default),
    import(`../../messages/${locale}/ai-commit.json`).then((m) => m.default),
    import(`../../messages/${locale}/privacy.json`).then((m) => m.default),
  ]);

  return {
    locale,
    messages: {
      site,
      navbar,
      footer,
      landing,
      axiom,
      sonderix,
      about,
      contact,
      archive,
      admin,
      substrate,
      aiCommit,
      privacy,
    },
  };
});
