import type * as React from 'react';
import { cn } from '../utils/cn';

export interface StatusBeaconProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  pulse?: boolean;
}

const colorMap = {
  primary: {
    halo: 'bg-(--color-primary-signal,#2E5BFF)/50',
    core: 'bg-white shadow-[0_0_6px_#ffffff]',
  },
  success: {
    halo: 'bg-(--color-status-success,#10B981)/50',
    core: 'bg-(--color-status-success,#10B981) shadow-[0_0_6px_#10B981]',
  },
  warning: {
    halo: 'bg-(--color-status-warning,#F59E0B)/50',
    core: 'bg-(--color-status-warning,#F59E0B) shadow-[0_0_6px_#F59E0B]',
  },
  error: {
    halo: 'bg-(--color-status-error,#EF4444)/50',
    core: 'bg-(--color-status-error,#EF4444) shadow-[0_0_6px_#EF4444]',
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
  const coreSizeClasses = size === 'sm' ? 'size-1' : 'size-1.5';

  return (
    <div
      aria-hidden="true"
      className={cn('relative inline-flex items-center justify-center', sizeClasses, className)}
      {...props}
    >
      <span
        className={cn(
          'absolute rounded-full blur-[2px]',
          sizeClasses,
          colors.halo,
          pulse && 'animate-ping opacity-75 motion-reduce:animate-none',
        )}
      />
      <span className={cn('relative rounded-full', coreSizeClasses, colors.core)} />
    </div>
  );
};

StatusBeacon.displayName = 'StatusBeacon';
