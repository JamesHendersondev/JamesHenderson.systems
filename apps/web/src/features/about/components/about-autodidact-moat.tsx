'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

export const AboutAutodidactMoat = () => {
  const t = useTranslations('about.moat');

  return (
    <section
      id="about-moat"
      aria-label="Independent Learning Philosophy and Systems Focus"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex min-w-0 flex-col gap-6 lg:col-span-6">
            <p className="font-sans text-base leading-relaxed text-zinc-200">{t('p1')}</p>
            <p className="font-sans text-sm leading-relaxed text-zinc-300">{t('p2')}</p>
            <p className="font-sans text-sm font-semibold text-white">{t('p3')}</p>
            <div className="flex flex-wrap gap-3 font-mono text-xs text-primary-signal">
              <span className="wrap-anywhere">
                <BreakableHeading text={t('tag1')} />
              </span>
              <span className="wrap-anywhere">
                <BreakableHeading text={t('tag2')} />
              </span>
              <span className="wrap-anywhere">
                <BreakableHeading text={t('tag3')} />
              </span>
            </div>
          </StaggerItem>

          <StaggerItem variant="rise" className="min-w-0 lg:col-span-6">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="w-full"
              contentClassName="p-5 sm:p-6 flex flex-col gap-4 font-mono text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-status-success font-semibold border-b border-white/10 pb-3">
                <span className="min-w-0 wrap-anywhere">
                  <BreakableHeading text={t('chartStatus')} />
                </span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>

              <div className="flex min-w-0 flex-col gap-3">
                <div className="flex min-w-0 flex-col gap-1 rounded-xl border border-white/10 bg-black/80 p-4">
                  <span className="text-xs text-zinc-400 wrap-anywhere">
                    <BreakableHeading text={t('chartAcademic')} />
                  </span>
                  <span className="font-sans text-xs text-zinc-300">{t('chartAcademicDesc')}</span>
                </div>
                <div className="flex min-w-0 flex-col gap-1 rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-4">
                  <span className="text-xs text-primary-signal font-bold wrap-anywhere">
                    <BreakableHeading text={t('chartVector')} />
                  </span>
                  <span className="font-sans text-xs text-zinc-200">{t('chartVectorDesc')}</span>
                </div>
              </div>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
