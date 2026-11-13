'use client';

import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import type * as React from 'react';
import { cn } from './cn';

export interface StatusBeaconProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  pulse?: boolean;
}

const colorMap = {
  primary: {
    halo: 'bg-primary-signal',
    core: 'bg-white shadow-[0_0_8px_#ffffff]',
  },
  success: {
    halo: 'bg-status-success',
    core: 'bg-status-success shadow-[0_0_8px_#10B981]',
  },
  warning: {
    halo: 'bg-status-warning',
    core: 'bg-status-warning shadow-[0_0_8px_#F59E0B]',
  },
  error: {
    halo: 'bg-status-error',
    core: 'bg-status-error shadow-[0_0_8px_#EF4444]',
  },
} as const;

export const StatusBeacon = ({
  variant = 'primary',
  size = 'md',
  pulse = false,
  className,
  ...props
}: StatusBeaconProps) => {
  const colors = colorMap[variant];
  const sizeClasses = size === 'sm' ? 'size-2.5' : 'size-3';
  const coreSizeClasses = size === 'sm' ? 'size-1.5' : 'size-2';
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className={cn('relative inline-flex items-center justify-center', sizeClasses, className)}
      {...props}
    >
      {pulse && !shouldReduceMotion && (
        <m.span
          className={cn('absolute rounded-full', sizeClasses, colors.halo)}
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{
            scale: [1, 2.2, 2.4],
            opacity: [0.7, 0.15, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeOut',
          }}
        />
      )}
      <span className={cn('relative rounded-full', coreSizeClasses, colors.core)} />
    </div>
  );
};

StatusBeacon.displayName = 'StatusBeacon';
