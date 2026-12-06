'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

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
    <m.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: MOTION_EASE }}
      whileHover={{ y: -4 }}
      className="relative z-20 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs text-white shadow-2xl backdrop-blur-md lg:absolute lg:bottom-16 lg:left-12 lg:w-72"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <span className="font-bold text-primary-signal uppercase">[ {t('foundationStack')} ]</span>
        <a
          href={siteConfig.projects.sonderixCore.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-300 hover:text-white transition-colors"
        >
          [ REPO ↗ ]
        </a>
      </div>
      <div className="flex flex-col gap-1.5 pt-1 text-xs text-zinc-300">
        <span>&gt; {t('runtime')}</span>
        <span>&gt; {t('framework')}</span>
        <span>&gt; {t('orm')}</span>
        <span>&gt; {t('data')}</span>
      </div>
    </m.div>
  );
};

const SystemIntegrityCard = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: MOTION_EASE }}
      whileHover={{ y: -4 }}
      className="relative z-20 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs text-white shadow-2xl backdrop-blur-md lg:absolute lg:bottom-16 lg:right-12 lg:w-72"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <span className="font-bold text-status-success uppercase">[ {t('systemIntegrity')} ]</span>
        <StatusBeacon variant="success" size="sm" pulse />
      </div>
      <div className="flex flex-col gap-1.5 pt-1 text-xs text-zinc-300">
        <span>&gt; {t('testRunner')}</span>
        <span>&gt; {t('coverage')}</span>
        <span>&gt; {t('ciCd')}</span>
        <span>&gt; {t('logs')}</span>
      </div>
    </m.div>
  );
};

export const SonderixHero = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <section
      id="sonderix-hero"
      aria-label="Sonderix Core Hero Overview"
      className="relative flex min-h-180 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 z-10 hidden font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase lg:block"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">
          [ PROJECT_ID: SX-01 ] {'//'} [ CLASS: MODULAR_MONOLITH ] {'//'} [ SPEC: NODE_22_LTS ]
        </span>
      </div>

      <div className="absolute right-4 top-4 z-10 font-mono text-xs text-zinc-400 sm:right-6 sm:top-6">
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
        <StaggerItem variant="slide" className="min-w-0 max-w-full">
          <h1 className="relative inline-block font-clash text-[clamp(2.25rem,10.5vw,5rem)] font-extrabold uppercase tracking-tight text-white select-none leading-none sm:text-7xl lg:text-[140px] wrap-anywhere">
            <span className="relative z-10 drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
              <BreakableHeading text={t('title')} />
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
          className="relative aspect-square w-64 p-3 sm:w-88 lg:w-96"
        >
          <CornerBrackets />
          <Image
            src="/images/case-studies/sonderix/sonderix-node-cube.png"
            alt="Sonderix Core Modular Monolith Hardware Engine"
            fill
            sizes="(max-width: 768px) 256px, 384px"
            priority
            className="object-contain p-2"
          />
        </m.div>
      </div>

      <div className="flex flex-col gap-4 sm:gap-6 lg:contents">
        <FoundationStackCard />
        <SystemIntegrityCard />
      </div>
    </section>
  );
};
