'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

const BiometricHeadshotFrame = () => {
  return (
    <StaggerItem variant="rise" className="relative flex justify-center lg:col-span-5">
      <m.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2, ease: MOTION_EASE }}
        className="relative aspect-3/4 w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
      >
        <Image
          src="/images/james.webp"
          alt="James Armstrong - Systems Architect"
          fill
          sizes="(max-width: 768px) 320px, 400px"
          priority
          className="object-cover object-top filter grayscale contrast-125"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl border border-primary-signal/30"
        />
      </m.div>
    </StaggerItem>
  );
};

export const AboutHero = () => {
  const t = useTranslations('about.hero');

  return (
    <section
      id="about-hero"
      aria-label="Biometric Overview and Professional Mission"
      className="relative flex min-h-160 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-14"
    >
      <BlueprintGrid />

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-6">
        <StaggerItem
          variant="fade"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-xs text-zinc-500"
        >
          <span>[ SUBJECT_ID: JAMES_ARMSTRONG ] {'//'} [ STATUS: VERIFIED_ENGINEER ]</span>
          <StatusBeacon variant="success" size="sm" pulse />
        </StaggerItem>

        <StaggerItem variant="slide">
          <h1 className="font-clash text-[clamp(2rem,8.5vw,5rem)] font-extrabold uppercase tracking-tight text-primary-signal leading-tight sm:leading-none drop-shadow-[0_0_35px_rgba(46,91,255,0.35)] break-words [overflow-wrap:anywhere]">
            {t('title')}
          </h1>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-5 sm:gap-6 lg:col-span-7">
            <p className="font-sans text-base leading-relaxed text-zinc-200 sm:text-lg">
              {t('thesis')}
            </p>

            <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/2 p-4 font-mono text-xs">
              <span className="text-primary-signal font-semibold">{t('missionTag')}</span>
              <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('missionText')}</p>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/2 p-4 font-mono text-xs">
              <span className="text-primary-signal font-semibold">{t('techThesisTag')}</span>
              <p className="font-sans text-xs leading-relaxed text-zinc-400">
                {t('techThesisText')}
              </p>
            </div>
          </StaggerItem>

          <BiometricHeadshotFrame />
        </div>
      </Stagger>
    </section>
  );
};
