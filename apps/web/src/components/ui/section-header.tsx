'use client';

import type * as React from 'react';
import { StaggerItem } from '@/components/providers/motion-primitives';
import { cn } from './cn';
import { ScrambleText } from './scramble-text';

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
  <header className={cn('z-10 flex flex-col gap-6 pb-8', HEADER_ALIGN[align], className)}>
    <div className={cn('flex flex-col gap-1', TEXT_ALIGN[align])}>
      <StaggerItem variant="slide">
        <h2
          className={cn(
            'font-clash text-4xl font-extrabold uppercase leading-none text-text-high sm:text-6xl xl:text-7xl',
            titleClassName,
          )}
        >
          <ScrambleText text={title} duration={0.5} />
        </h2>
      </StaggerItem>
      {subtitle && (
        <StaggerItem variant="fade">
          <span
            className={cn(
              'font-mono text-sm font-medium tracking-tight text-primary-signal uppercase',
              subtitleClassName,
            )}
          >
            <ScrambleText text={subtitle} duration={0.55} />
          </span>
        </StaggerItem>
      )}
    </div>
    {status && <div className={cn('flex shrink-0', statusClassName)}>{status}</div>}
  </header>
);
