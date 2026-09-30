import type { Metadata } from 'next';
import type * as React from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'James Armstrong | Systems Architecture & Telemetry',
  description: 'Edge-native systems engineering portfolio and live telemetry dashboard.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--color-bg-base,#050505)] text-[var(--color-text-high,#FFFFFF)] antialiased font-sans"
      >
        {children}
      </body>
    </html>
  );
}
