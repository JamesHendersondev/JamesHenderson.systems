import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Footer } from '@/components/layout/footer';
import { NavigationHud } from '@/components/layout/navigation-hud';
import { MotionProvider } from '@/components/providers/motion-primitives';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { WebVitals } from '@/components/providers/web-vitals';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';
import { getScopedMessages } from '@/i18n/scoped-messages';

const geistSans = localFont({
  src: '../../../public/fonts/Geist-VariableFont_wght.ttf',
  variable: '--font-geist-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../../../public/fonts/JetBrainsMono-VariableFont_wght.ttf',
  variable: '--font-mono',
  display: 'swap',
});

const clashGrotesk = localFont({
  src: '../../../public/fonts/ClashGrotesk-Variable.ttf',
  variable: '--font-clash',
  display: 'swap',
});

const isValidLocale = (locale: string): locale is (typeof routing.locales)[number] => {
  return routing.locales.includes(locale as (typeof routing.locales)[number]);
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    title: {
      default: t('title'),
      template: `%s | ${siteConfig.name}`,
    },
    description: t('description'),
    metadataBase: new URL(siteConfig.url),
  };
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
  readonly params: Promise<{ locale: string }>;
}

const RootLayout = async ({ children, params }: RootLayoutProps) => {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const headersList = await headers();
  const nonce = headersList.get('x-nonce') ?? undefined;

  const [messages, tSite] = await Promise.all([
    getScopedMessages(locale, ['site', 'navbar', 'footer']),
    getTranslations({ locale, namespace: 'site' }),
  ]);

  const localizedUrl =
    locale === routing.defaultLocale ? siteConfig.url : `${siteConfig.url}/${locale}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: tSite('role'),
        url: localizedUrl,
        sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Colombo',
          addressCountry: 'LK',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: localizedUrl,
        name: siteConfig.name,
        description: tSite('description'),
        publisher: {
          '@id': `${siteConfig.url}/#person`,
        },
      },
    ],
  };

  return (
    <html
      lang={locale}
      className={`dark ${geistSans.variable} ${jetbrainsMono.variable} ${clashGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="relative flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-black font-sans text-text-high antialiased selection:bg-primary-signal selection:text-white"
      >
        <script type="application/ld+json" nonce={nonce}>
          {JSON.stringify(structuredData)}
        </script>
        <WebVitals />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SmoothScroll>
            <MotionProvider>
              <NavigationHud />
              <div className="flex w-full min-w-0 max-w-full flex-1 flex-col overflow-x-hidden">
                {children}
              </div>
              <Footer />
            </MotionProvider>
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
