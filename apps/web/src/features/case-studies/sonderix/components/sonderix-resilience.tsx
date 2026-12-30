'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, StatusBeacon } from '@/components/ui';

const SingleflightMultiplexer = () => {
  const t = useTranslations('sonderix.resilience');
  const sfMapText = t.raw('sfMap') as string;

  return (
    <StaggerItem variant="rise" className="min-w-0 flex-1">
      <AnimatedBorder
        duration={5}
        color="#4D73FF"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
            {'//'} <BreakableHeading text={t('sfTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-primary-signal/40 bg-primary-signal/15 px-2.5 py-1 text-xs font-bold text-primary-signal wrap-anywhere">
            {t('sfBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col items-start gap-1 rounded-xl border border-white/10 bg-white/2 p-3.5 text-zinc-300 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <span className="text-xs text-zinc-400 uppercase">{t('sfIngressLabel')}</span>
            <span className="font-bold text-white">{t('sfIngress')}</span>
          </div>

          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-2 rounded-xl border border-primary-signal/60 bg-primary-signal/10 p-4 shadow-[0_0_24px_rgba(77,115,255,0.2)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-primary-signal uppercase wrap-anywhere">
                <BreakableHeading text={t('sfMutexLabel')} />
              </span>
              <StatusBeacon variant="primary" size="sm" pulse />
            </div>
            <span className="font-mono text-xs font-bold text-white wrap-anywhere">
              {sfMapText}
            </span>
            <span className="text-xs text-zinc-300">{t('sfSubNote')}</span>
          </m.div>

          <div className="flex flex-col items-start gap-1 rounded-xl border border-status-success/40 bg-status-success/10 p-3.5 font-bold text-status-success shadow-[0_0_15px_rgba(16,185,129,0.15)] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <span className="text-xs uppercase">{t('sfReadLabel')}</span>
            <span className="wrap-anywhere">{t('sfDb')}</span>
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">{t('sfSavings')}</span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const CircuitBreakerModule = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <StaggerItem variant="rise" className="min-w-0 flex-1">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
            {'//'} <BreakableHeading text={t('cbTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300">
            {t('cbBadge')}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-success/40 bg-status-success/10 p-3.5 font-bold text-status-success"
          >
            <div className="flex items-center gap-2.5">
              <StatusBeacon variant="success" size="sm" pulse />
              <span>{t('cbState')} 01</span>
            </div>
            <span className="wrap-anywhere">[ {t('cbClosed')} ]</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-3.5 font-bold text-status-error"
          >
            <div className="flex items-center gap-2.5">
              <StatusBeacon variant="error" size="sm" pulse />
              <span>{t('cbState')} 02</span>
            </div>
            <span className="wrap-anywhere">[ {t('cbOpen')} ]</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-warning/40 bg-status-warning/10 p-3.5 font-bold text-status-warning"
          >
            <div className="flex items-center gap-2.5">
              <StatusBeacon variant="warning" size="sm" pulse />
              <span>{t('cbState')} 03</span>
            </div>
            <span className="wrap-anywhere">[ {t('cbHalf')} ]</span>
          </m.div>
        </div>

        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">
          {t('cbFallback')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const StartupHygieneBar = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <StaggerItem variant="fade">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5 text-primary-signal">
          <StatusBeacon variant="primary" size="sm" pulse />
          <span className="font-semibold text-white uppercase wrap-anywhere">
            {t('hygieneWarm')}
          </span>
        </div>
        <span className="text-xs font-medium text-zinc-400 wrap-anywhere">{t('hygienePurge')}</span>
      </div>
    </StaggerItem>
  );
};

export const SonderixResilienceSection = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <section
      id="sonderix-resilience"
      aria-label="Sonderix Cache Stampede Defense and Circuit Breaker"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-5 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <StaggerItem variant="slide" className="flex max-w-2xl flex-col gap-4">
          <span className="font-mono text-xs font-semibold text-primary-signal uppercase tracking-widest">
            [ {t('eyebrow')} ]
          </span>
          <h2 className="font-clash text-3xl font-bold text-white uppercase sm:text-5xl">
            {t('title')}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SingleflightMultiplexer />
          <CircuitBreakerModule />
        </div>

        <StartupHygieneBar />
      </Stagger>
    </section>
  );
};
