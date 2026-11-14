'use client';

import type * as React from 'react';
import { StaggerItem } from '@/components/providers/motion-primitives';
import { cn } from './cn';

type SectionHeaderAlign = 'left' | 'center' | 'right';

export interface SectionHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly status?: React.ReactNode;
  readonly align?: SectionHeaderAlign;
  readonly className?: string;
  readonly titleClassName?: string;
  readonly subtitleClassName?: string;
  readonly statusClassName?: string;
}

const HEADER_ALIGN: Record<SectionHeaderAlign, string> = {
  left: 'md:flex-row md:items-end md:justify-between',
  right: 'md:flex-row-reverse md:items-end md:justify-between',
  center: 'items-center justify-center text-center',
};

const TEXT_ALIGN: Record<SectionHeaderAlign, string> = {
  left: 'items-start text-left',
  right: 'items-start text-left md:items-end md:text-right',
  center: 'items-center text-center',
};

export const SectionHeader = ({
  title,
  subtitle,
  status,
  align = 'left',
  className,
  titleClassName,
  subtitleClassName,
  statusClassName,
}: SectionHeaderProps) => (
  <header
    className={cn('z-10 flex flex-col gap-4 pb-6 sm:gap-6 sm:pb-8', HEADER_ALIGN[align], className)}
  >
    <div className={cn('flex flex-col gap-1.5', TEXT_ALIGN[align])}>
      <StaggerItem variant="slide">
        <h2
          className={cn(
            'font-clash text-[clamp(1.75rem,7.2vw,2.5rem)] font-extrabold uppercase leading-tight tracking-tight text-text-high sm:text-6xl sm:leading-none xl:text-7xl break-words [overflow-wrap:anywhere]',
            titleClassName,
          )}
        >
          {title}
        </h2>
      </StaggerItem>
      {subtitle && (
        <StaggerItem variant="fade">
          <span
            className={cn(
              'font-mono text-xs sm:text-sm font-medium tracking-tight text-primary-signal uppercase break-words [overflow-wrap:anywhere]',
              subtitleClassName,
            )}
          >
            {subtitle}
          </span>
        </StaggerItem>
      )}
    </div>
    {status && <div className={cn('flex shrink-0', statusClassName)}>{status}</div>}
  </header>
);
