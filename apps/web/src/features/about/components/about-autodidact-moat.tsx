'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AboutAutodidactMoat = () => {
  const t = useTranslations('about.moat');

  return (
    <section
      id="about-moat"
      aria-label="Autodidact Discipline and Upskilling Velocity Curve"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-6 lg:col-span-6">
            <p className="font-sans text-base leading-relaxed text-zinc-200">{t('p1')}</p>
            <p className="font-sans text-sm leading-relaxed text-zinc-300">{t('p2')}</p>
            <p className="font-sans text-sm font-semibold text-white">{t('p3')}</p>
            <div className="flex flex-wrap gap-3 font-mono text-xs text-primary-signal">
              <span>{t('tag1')}</span>
              <span>{t('tag2')}</span>
              <span>{t('tag3')}</span>
            </div>
          </StaggerItem>

          <StaggerItem variant="rise" className="lg:col-span-6">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="w-full"
              contentClassName="p-6 flex flex-col gap-4 font-mono text-xs"
            >
              <div className="flex items-center justify-between text-[11px] text-status-success font-semibold">
                <span>{t('chartStatus')}</span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <div className="relative h-48 w-full rounded-xl border border-white/10 bg-black/80 p-2 flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 150"
                  className="size-full overflow-visible"
                >
                  <line x1="20" y1="130" x2="380" y2="130" stroke="#27272A" strokeWidth="1" />
                  <line x1="20" y1="20" x2="20" y2="130" stroke="#27272A" strokeWidth="1" />
                  <line
                    x1="20"
                    y1="130"
                    x2="360"
                    y2="30"
                    stroke="#52525B"
                    strokeDasharray="4 4"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 20 130 Q 240 125 360 30"
                    fill="none"
                    stroke="#2E5BFF"
                    strokeWidth="2.5"
                  />
                  <circle cx="360" cy="30" r="4" fill="#10B981" />
                </svg>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] text-zinc-500">
                <span>{t('chartAcademic')}</span>
                <span className="text-primary-signal">{t('chartVector')}</span>
              </div>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
