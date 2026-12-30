'use client';

import { Fragment, type ReactNode } from 'react';
import { StaggerItem } from '@/components/providers/motion-primitives';
import { cn } from './cn';

export const BreakableHeading = ({ text }: { readonly text: string }) => {
  if (!text.includes('_')) return text;
  const segments = text.split('_');
  const seen: Record<string, number> = {};

  return (
    <>
      {segments.map((segment, index) => {
        seen[segment] = (seen[segment] ?? 0) + 1;
        const key = `${segment}-${seen[segment]}`;
        const isLast = index === segments.length - 1;
        return (
          <Fragment key={key}>
            {segment}
            {!isLast && (
              <>
                _<wbr />
              </>
            )}
          </Fragment>
        );
      })}
    </>
  );
};

type SectionHeaderAlign = 'left' | 'center' | 'right';

export interface SectionHeaderProps {
  readonly title: ReactNode;
  readonly subtitle?: string;
  readonly status?: ReactNode;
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
    className={cn(
      'z-10 flex min-w-0 flex-col gap-4 pb-6 sm:gap-6 sm:pb-8',
      HEADER_ALIGN[align],
      className,
    )}
  >
    <div className={cn('flex min-w-0 flex-col gap-1.5', TEXT_ALIGN[align])}>
      <StaggerItem variant="slide" className="min-w-0 max-w-full">
        <h2
          className={cn(
            'font-clash text-[clamp(1.15rem,4.7vw,2.25rem)] font-extrabold uppercase leading-tight tracking-tight text-text-high md:text-[clamp(2rem,4.2vw,3.25rem)] md:leading-none xl:text-[clamp(2.75rem,3.6vw,4.25rem)] wrap-anywhere',
            titleClassName,
          )}
        >
          {typeof title === 'string' ? <BreakableHeading text={title} /> : title}
        </h2>
      </StaggerItem>
      {subtitle && (
        <StaggerItem variant="fade" className="min-w-0 max-w-full">
          <span
            className={cn(
              'font-mono text-xs sm:text-sm font-medium tracking-tight text-primary-signal uppercase wrap-anywhere',
              subtitleClassName,
            )}
          >
            <BreakableHeading text={subtitle} />
          </span>
        </StaggerItem>
      )}
    </div>
    {status && <div className={cn('flex shrink-0', statusClassName)}>{status}</div>}
  </header>
);
