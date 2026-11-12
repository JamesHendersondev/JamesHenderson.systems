import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'en' | 'de')) {
    locale = routing.defaultLocale;
  }

  const dictionary =
    locale === 'de' ? (await import('@/content/de')).de : (await import('@/content/en')).en;

  return {
    locale,
    messages: dictionary,
  };
});
