import type { Metadata } from 'next';
import type * as React from 'react';

export const metadata: Metadata = {
  title: 'James Armstrong | Systems Architecture & Telemetry',
  description: 'Edge-native systems engineering portfolio and live telemetry dashboard.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
