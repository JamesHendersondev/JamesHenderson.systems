'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

export const AboutMilestoneSpine = () => {
  const t = useTranslations('about.milestoneSpine');

  return (
    <section
      id="about-milestones"
      aria-label="Chronological Engineering Milestones"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="h-full"
              contentClassName="p-6 flex flex-col justify-between gap-4 font-mono text-xs"
            >
              <div>
                <span className="text-zinc-500">ENTRY_01: [ 2012 {'//'} THE_SPARK ]</span>
                <h3 className="font-clash text-2xl font-bold uppercase text-white mt-2">
                  {t('entry1Title')}
                </h3>
              </div>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">{t('entry1Desc')}</p>
              <span className="text-status-success font-semibold">{t('entry1Status')}</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
