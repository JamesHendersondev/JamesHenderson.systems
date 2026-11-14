'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

const CornerBrackets = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
    <div className="absolute left-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute left-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute right-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute right-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 left-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 left-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 right-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 right-0 h-1 w-6 bg-white" />
  </div>
);

const NarrativeLogs = () => {
  const t = useTranslations('about.hero');

  return (
    <StaggerItem variant="rise" className="flex flex-col gap-6 lg:col-span-7">
      <p className="font-sans text-base leading-relaxed text-zinc-200 sm:text-lg">{t('thesis')}</p>
      <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/2 p-4 font-mono text-xs">
        <span className="text-primary-signal font-semibold">{t('missionTag')}</span>
        <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('missionText')}</p>
      </div>
      <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/2 p-4 font-mono text-xs">
        <span className="text-primary-signal font-semibold">{t('techThesisTag')}</span>
        <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('techThesisText')}</p>
      </div>
    </StaggerItem>
  );
};

export const AboutHero = () => {
  const t = useTranslations('about.hero');

  return (
    <section
      id="about-hero"
      aria-label="Biometric Overview and Professional Mission"
      className="relative flex min-h-180 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />
      <CornerBrackets />

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-6">
        <StaggerItem
          variant="fade"
          className="flex items-center justify-between font-mono text-xs text-zinc-500"
        >
          <span>[ SUBJECT_ID: JAMES_ARMSTRONG ] {'//'} [ STATUS: VERIFIED_ENGINEER ]</span>
          <StatusBeacon variant="success" size="sm" pulse />
        </StaggerItem>
        <StaggerItem variant="slide">
          <h1 className="font-clash text-5xl font-extrabold uppercase tracking-tight text-primary-signal drop-shadow-[0_0_35px_rgba(46,91,255,0.35)] sm:text-7xl lg:text-9xl">
            {t('title')}
          </h1>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <NarrativeLogs />
        </div>
      </Stagger>
    </section>
  );
};
