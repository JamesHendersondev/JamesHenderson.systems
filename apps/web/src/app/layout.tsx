import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/layout/footer';
import { NavigationHud } from '@/components/layout/navigation-hud';
import { MotionProvider } from '@/components/providers/motion-primitives';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { siteConfig } from '@/config/site';

const syne = localFont({
  src: '../../public/fonts/Syne-VariableFont_wght.ttf',
  variable: '--font-syne',
  display: 'swap',
});

const geistSans = localFont({
  src: '../../public/fonts/Geist-VariableFont_wght.ttf',
  variable: '--font-geist-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../../public/fonts/JetBrainsMono-VariableFont_wght.ttf',
  variable: '--font-mono',
  display: 'swap',
});

const clashGrotesk = localFont({
  src: '../../public/fonts/ClashGrotesk-Variable.ttf',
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
// will enable these after next section completion.
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${geistSans.variable} ${jetbrainsMono.variable} ${clashGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-black font-sans text-text-high antialiased selection:bg-primary-signal selection:text-white"
      >
        <SmoothScroll>
          <MotionProvider>
            {/* <NavigationHud /> */}
            <div className="flex-1">{children}</div>
            {/* <Footer /> */}
          </MotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
};

export default RootLayout;
