import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type * as React from 'react';
import '@/styles/globals.css';

import { Footer } from '@/components/footer';
import { NavigationHud } from '@/components/navigation-hud';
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
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const clashGrotesk = localFont({
  src: '../../public/fonts/ClashGrotesk-Variable.ttf',
  variable: '--font-clash-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Systems Architecture & Telemetry`,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${syne.variable} ${geistSans.variable} ${jetbrainsMono.variable} ${clashGrotesk.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-surface-base font-sans text-text-high antialiased selection:bg-primary-signal selection:text-white"
      >
        <NavigationHud />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
