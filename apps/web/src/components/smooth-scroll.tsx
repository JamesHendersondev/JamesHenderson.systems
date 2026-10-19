'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import * as React from 'react';

const ScrollReset = () => {
  const lenis = useLenis();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!pathname) return;

    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
};

export interface SmoothScrollProps {
  readonly children: React.ReactNode;
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        syncTouch: false,
      }}
    >
      <ScrollReset />
      {children}
    </ReactLenis>
  );
};
