'use client';

import { cn } from '@acme/ui';
import * as m from 'motion/react-m';
import type * as React from 'react';
import { MOTION_EASE } from '@/components/providers/motion-primitives';

export interface AnimatedCardProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly containerClassName?: string;
}

export const AnimatedCard = ({ children, className, containerClassName }: AnimatedCardProps) => {
  return (
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className={cn(
        'group relative flex min-w-0 w-full flex-col overflow-hidden rounded-2xl p-px',
        containerClassName,
      )}
    >
      <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#000000_0%,#2E5BFF_50%,#000000_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <span className="absolute inset-0 rounded-2xl border border-border-subtle/40 transition-opacity duration-500 group-hover:opacity-0" />

      <div
        className={cn(
          'relative flex h-full w-full flex-col justify-between gap-8 rounded-2xl bg-black/90 p-5 sm:p-6 xl:p-8',
          className,
        )}
      >
        {children}
      </div>
    </m.article>
  );
};
