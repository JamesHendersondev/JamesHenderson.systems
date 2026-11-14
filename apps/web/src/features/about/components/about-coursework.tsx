'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

export const AboutCoursework = () => {
  const t = useTranslations('about.coursework');

  return (
    <section
      id="about-coursework"
      aria-label="University of Moratuwa Temporal Calibration"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-zinc-500">{t('node1.tag')}</span>
                <h4 className="font-bold text-white uppercase mt-1">{t('node1.title')}</h4>
              </div>
              <span className="text-primary-signal font-bold">{t('node1.id')}</span>
              <span className="text-status-success text-[10px]">{t('node1.status')}</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
