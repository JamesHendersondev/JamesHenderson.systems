import type { Metadata } from 'next';
import { Geist, JetBrains_Mono, Syne } from 'next/font/google';
import type * as React from 'react';
import '@/styles/globals.css';
import { Footer } from '@/components/footer';
import { NavigationHud } from '@/components/navigation-hud';

// 1. Display & Headings (H1, H2, H3)
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['700', '800'],
  display: 'swap',
});

// 2. Body & Prose (Main, Large)
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

// 3. Monospace & Labels (Code, Labels, HUD Navigation)
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'James Armstrong | Systems Architecture & Telemetry',
  description: 'Edge-native systems engineering portfolio and live telemetry dashboard.',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${syne.variable} ${geistSans.variable} ${jetbrainsMono.variable}`}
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
