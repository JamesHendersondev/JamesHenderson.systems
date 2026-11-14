'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

export const AboutAutodidactMoat = () => {
  const t = useTranslations('about.moat');

  return (
    <section
      id="about-moat"
      aria-label="Autodidact Moat and Upskilling Velocity Curve"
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
        </div>
      </Stagger>
    </section>
  );
};
