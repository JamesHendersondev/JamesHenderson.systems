'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const SingleflightMultiplexer = () => {
  const t = useTranslations('sonderix.resilience');
  const sfMapText = t.raw('sfMap') as string;

  return (
    <StaggerItem variant="rise" className="flex-1">
      <AnimatedBorder
        duration={5}
        color="#2E5BFF"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-bold text-white uppercase tracking-wider">
            {'//'} {t('sfTitle')}
          </span>
          <span className="rounded-md border border-primary-signal/40 bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal">
            {t('sfBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/2 p-3.5 text-zinc-300">
            <span className="text-[10px] text-zinc-400 uppercase">PARALLEL_INGRESS</span>
            <span className="font-bold text-white">{t('sfIngress')}</span>
          </div>

          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-2 rounded-xl border border-primary-signal/60 bg-primary-signal/10 p-4 shadow-[0_0_24px_rgba(46,91,255,0.2)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-primary-signal uppercase">
                COALESCING_MUTEX_MAP
              </span>
              <StatusBeacon variant="primary" size="sm" pulse />
            </div>
            <span className="font-mono text-xs font-bold text-white">{sfMapText}</span>
            <span className="text-[10px] text-zinc-400">
              99 CALLERS SUBSCRIBE TO FLIGHT PROMISE
            </span>
          </m.div>

          <div className="flex items-center justify-between rounded-xl border border-status-success/40 bg-status-success/10 p-3.5 font-bold text-status-success shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <span className="text-[10px] uppercase">DISPATCHED_READ</span>
            <span>{t('sfDb')}</span>
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
          {'SAVINGS: 99% DATABASE PRESSURE REDUCTION // ZERO CACHE STAMPEDE'}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const CircuitBreakerModule = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-bold text-white uppercase tracking-wider">
            {'//'} {t('cbTitle')}
          </span>
          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300">
            {t('cbBadge')}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex items-center justify-between rounded-xl border border-status-success/40 bg-status-success/10 p-3.5 font-bold text-status-success"
          >
            <div className="flex items-center gap-2">
              <StatusBeacon variant="success" size="sm" pulse />
              <span>STATE_01</span>
            </div>
            <span>[ {t('cbClosed')} ]</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex items-center justify-between rounded-xl border border-status-error/40 bg-status-error/10 p-3.5 font-bold text-status-error"
          >
            <div className="flex items-center gap-2">
              <StatusBeacon variant="error" size="sm" pulse />
              <span>STATE_02</span>
            </div>
            <span>[ {t('cbOpen')} ]</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex items-center justify-between rounded-xl border border-status-warning/40 bg-status-warning/10 p-3.5 font-bold text-status-warning"
          >
            <div className="flex items-center gap-2">
              <StatusBeacon variant="warning" size="sm" pulse />
              <span>STATE_03</span>
            </div>
            <span>[ {t('cbHalf')} ]</span>
          </m.div>
        </div>

        <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
          FALLBACK_STRATEGY: SEAMLESS RECOVERY DIRECT TO REPLICA POSTGRES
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
          <span className="font-semibold text-white uppercase">{t('hygieneWarm')}</span>
        </div>
        <span className="text-[11px] font-medium text-zinc-400">{t('hygienePurge')}</span>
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
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <StaggerItem variant="slide" className="flex max-w-2xl flex-col gap-4">
          <span className="font-mono text-xs font-semibold text-primary-signal uppercase tracking-widest">
            [ {t('eyebrow')} ]
          </span>
          <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
            {t('title')}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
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
