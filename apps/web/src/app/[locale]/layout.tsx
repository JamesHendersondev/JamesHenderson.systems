import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/layout/footer';
import { NavigationHud } from '@/components/layout/navigation-hud';
import { MotionProvider } from '@/components/providers/motion-primitives';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { siteConfig } from '@/config/site';
import { ContentProvider, de, en } from '@/content';
import { routing } from '@/i18n/routing';

const syne = localFont({
  src: '../../../public/fonts/Syne-VariableFont_wght.ttf',
  variable: '--font-syne',
  display: 'swap',
});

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

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Systems Architect & Full-Stack Engineer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
  readonly params: Promise<{ locale: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'en' | 'de')) {
    notFound();
  }

  const activeLocale = locale as 'en' | 'de';
  const content = activeLocale === 'de' ? de : en;

  return (
    <html
      lang={activeLocale}
      className={`dark ${syne.variable} ${geistSans.variable} ${jetbrainsMono.variable} ${clashGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-black font-sans text-text-high antialiased selection:bg-primary-signal selection:text-white"
      >
        <ContentProvider content={content} locale={activeLocale}>
          <SmoothScroll>
            <MotionProvider>
              <NavigationHud />
              <div className="flex-1">{children}</div>
              <Footer />
            </MotionProvider>
          </SmoothScroll>
        </ContentProvider>
      </body>
    </html>
  );
}
