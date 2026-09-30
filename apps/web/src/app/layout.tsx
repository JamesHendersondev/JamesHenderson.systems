import type { Metadata } from 'next';
import type * as React from 'react';
import '@/styles/globals.css';
import { NavigationHud } from '@/components/navigation-hud';

export const metadata: Metadata = {
  title: 'James Armstrong | Systems Architecture & Telemetry',
  description: 'Edge-native systems engineering portfolio and live telemetry dashboard.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--color-bg-base,#050505)] text-[var(--color-text-high,#FFFFFF)] antialiased font-sans flex flex-col"
      >
        <NavigationHud />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
