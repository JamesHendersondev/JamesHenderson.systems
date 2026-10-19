import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type * as React from 'react';
import '@/styles/globals.css';
import { Footer } from '@/components/footer';
import { NavigationHud } from '@/components/navigation-hud';

// 1. Display & Headings (H1, H2, H3)
const syne = localFont({
  src: '../../public/fonts/Syne-VariableFont_wght.ttf',
  variable: '--font-syne',
  display: 'swap',
});

// 2. Body & Prose (Main, Large)
const geistSans = localFont({
  src: '../../public/fonts/Geist-VariableFont_wght.ttf',
  variable: '--font-geist-sans',
  display: 'swap',
});

// 3. Monospace & Labels (Code, Labels, HUD Navigation)
const jetbrainsMono = localFont({
  src: '../../public/fonts/JetBrainsMono-VariableFont_wght.ttf',
  variable: '--font-jetbrains-mono',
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
        {/* <NavigationHud /> */}
        <div className="flex-1">{children}</div>
        {/* <Footer /> */}
      </body>
    </html>
  );
};

export default RootLayout;
