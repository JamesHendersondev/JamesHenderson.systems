'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';

export const AboutHero = () => {
  const t = useTranslations('about.hero');

  return (
    <section
      id="about-hero"
      aria-label="Biometric Overview and Engineering Dossier"
      className="relative flex min-h-140 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-6">
        <StaggerItem
          variant="fade"
          className="flex items-center justify-between font-mono text-xs text-zinc-500"
        >
          <span>{t('subjectId')}</span>
          <StatusBeacon variant="success" size="sm" pulse />
        </StaggerItem>
        <StaggerItem variant="slide">
          <h1 className="font-clash text-5xl font-extrabold uppercase tracking-tight text-primary-signal drop-shadow-[0_0_35px_rgba(46,91,255,0.35)] sm:text-7xl lg:text-9xl">
            {t('title')}
          </h1>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
