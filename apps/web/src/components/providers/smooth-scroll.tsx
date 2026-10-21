'use client';

import 'lenis/dist/lenis.css';

import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import * as React from 'react';

const lenisOptions = {
  lerp: 0.1,
  anchors: {
    offset: 80,
  },
  syncTouch: false,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
} as const;

const ScrollReset = () => {
  const lenis = useLenis();
  const pathname = usePathname();

  const isFirstRender = React.useRef(true);

  const isPopNavigation = React.useRef(false);

  React.useEffect(() => {
    const handlePopState = () => {
      isPopNavigation.current = true;
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  React.useEffect(() => {
    if (!pathname || !lenis) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      isPopNavigation.current = false;
      return;
    }

    if (isPopNavigation.current) {
      isPopNavigation.current = false;
      return;
    }

    const hash = window.location.hash;

    lenis.scrollTo(hash || 0, {
      immediate: true,
      force: true,
    });
  }, [pathname, lenis]);

  return null;
};

export interface SmoothScrollProps {
  readonly children: React.ReactNode;
}

export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  return (
    <ReactLenis root options={lenisOptions}>
      <ScrollReset />
      {children}
    </ReactLenis>
  );
};
