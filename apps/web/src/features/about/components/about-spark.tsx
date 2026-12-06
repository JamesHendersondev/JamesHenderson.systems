'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

export const AboutSpark = () => {
  const t = useTranslations('about.spark');

  return (
    <section
      id="about-spark"
      aria-label="Origin Hardware Dissection and Independent Engineering Roots"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-6 lg:col-span-7">
            <p className="font-sans text-base leading-relaxed text-zinc-300 sm:text-lg">
              {t('p1')}
            </p>
            <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t('p2')}
            </p>
            <span className="font-mono text-xs font-bold text-status-success">
              {t('coreTrait')}
            </span>
          </StaggerItem>

          <StaggerItem variant="rise" className="lg:col-span-5">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="w-full"
              contentClassName="p-6 flex flex-col gap-3 font-mono text-xs"
            >
              <span className="font-bold text-white border-b border-white/10 pb-2">
                {t('attributesTitle')}
              </span>
              <span className="text-primary-signal font-semibold">{t('attr1')}</span>
              <span className="text-primary-signal font-semibold">{t('attr2')}</span>
              <span className="text-primary-signal font-semibold">{t('attr3')}</span>
              <span className="text-primary-signal font-semibold">{t('attr4')}</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
