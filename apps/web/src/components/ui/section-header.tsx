'use client';

import type * as React from 'react';
import { StaggerItem } from '@/components/providers/motion-primitives';

export interface SectionHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly status?: React.ReactNode;
  readonly className?: string;
  readonly reverse?: boolean;
}

export const SectionHeader = ({
  title,
  subtitle,
  status,
  className = '',
  reverse = false,
}: SectionHeaderProps) => (
  <header
    className={`z-10 flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row ${
      reverse ? 'md:flex-row-reverse md:items-start' : 'md:items-end'
    } ${className}`}
  >
    <div className={`flex flex-col gap-1 ${reverse ? 'md:items-end' : ''}`}>
      <StaggerItem variant="slide">
        <h2 className="font-clash text-4xl font-extrabold uppercase leading-none text-text-high sm:text-6xl xl:text-7xl">
          {title}
        </h2>
      </StaggerItem>
      {subtitle && (
        <StaggerItem variant="fade">
          <span className="font-mono text-sm font-medium tracking-tight text-primary-signal uppercase">
            {subtitle}
          </span>
        </StaggerItem>
      )}
    </div>
    {status && <div className="flex shrink-0">{status}</div>}
  </header>
);
