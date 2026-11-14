// filepath: apps/web/src/features/case-studies/sonderix/components/sonderix-hero.tsx
'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_45%,transparent_90%)]"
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

const FoundationStackCard = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <StaggerItem variant="rise" className="w-full lg:w-auto">
      <m.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: MOTION_EASE }}
        className="relative z-10 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-5 font-mono text-xs text-white shadow-2xl backdrop-blur-md sm:p-6 lg:absolute lg:bottom-16 lg:left-12 lg:w-72"
      >
        <span className="border-b border-white/5 pb-2 font-bold text-primary-signal uppercase">
          [ {t('foundationStack')} ]
        </span>
        <div className="flex flex-col gap-1.5 pt-1 text-[11px] text-zinc-300">
          <span>&gt; {t('runtime')}</span>
          <span>&gt; {t('framework')}</span>
          <span>&gt; {t('orm')}</span>
          <span>&gt; {t('data')}</span>
        </div>
      </m.div>
    </StaggerItem>
  );
};

const SystemIntegrityCard = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <StaggerItem variant="rise" className="w-full lg:w-auto">
      <m.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: MOTION_EASE }}
        className="relative z-10 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-5 font-mono text-xs text-white shadow-2xl backdrop-blur-md sm:p-6 lg:absolute lg:bottom-16 lg:right-12 lg:w-72"
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <span className="font-bold text-status-success uppercase">
            [ {t('systemIntegrity')} ]
          </span>
          <StatusBeacon variant="success" size="sm" pulse />
        </div>
        <div className="flex flex-col gap-1.5 pt-1 text-[11px] text-zinc-300">
          <span>&gt; {t('testRunner')}</span>
          <span>&gt; {t('coverage')}</span>
          <span>&gt; {t('ciCd')}</span>
          <span>&gt; {t('logs')}</span>
        </div>
      </m.div>
    </StaggerItem>
  );
};

export const SonderixHero = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <section
      id="sonderix-hero"
      aria-label="Sonderix Core Hero Overview"
      className="relative flex min-h-220 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />

      <div className="absolute right-6 top-6 z-10 font-mono text-[10px] text-zinc-500 sm:text-xs">
        <span>[ {t('ref')} ]</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 bottom-12 z-0 hidden select-none font-clash text-[280px] font-bold leading-none text-white/5 lg:block"
      >
        [02]
      </div>

      <Stagger
        trigger="mount"
        className="relative z-10 flex w-full flex-col items-center pt-8 text-center sm:pt-12"
      >
        <StaggerItem variant="slide">
          <h1 className="relative inline-block font-clash text-5xl font-extrabold uppercase tracking-tight text-white select-none sm:text-7xl lg:text-[140px] lg:leading-none">
            <span className="relative z-10 drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
              {t('title')}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 opacity-40 mix-blend-multiply bg-[radial-gradient(#000_1px,transparent_1px)] bg-size-[3px_3px]"
            />
          </h1>
        </StaggerItem>
      </Stagger>

      <div className="relative z-10 flex w-full items-center justify-center py-6 lg:py-10">
        <m.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
          className="relative aspect-square w-72 p-4 sm:w-88 lg:w-96"
        >
          <CornerBrackets />
          <Image
            src="/images/case-studies/sonderix/sonderix-node-cube.png"
            alt="Sonderix Core Modular Monolith Hardware Engine"
            fill
            sizes="(max-width: 768px) 288px, 384px"
            priority
            className="object-contain p-2"
          />
        </m.div>
      </div>

      <Stagger trigger="view" className="flex flex-col gap-6 lg:contents">
        <FoundationStackCard />
        <SystemIntegrityCard />
      </Stagger>
    </section>
  );
};
