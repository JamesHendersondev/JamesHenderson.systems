'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const SingleflightPanel = () => {
  const t = useTranslations('sonderix.resilience');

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
          <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30">
            {t('sfBadge')}
          </span>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/2 p-3.5 text-zinc-300"
          >
            <span>INGRESS_TRAFFIC</span>
            <span className="font-bold text-white">{t('sfIngress')}</span>
          </m.div>

          <div aria-hidden="true" className="flex h-5 items-center">
            <span className="text-primary-signal">↓</span>
          </div>

          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex w-full items-center justify-between rounded-xl border border-primary-signal/50 bg-primary-signal/10 p-3.5 font-semibold text-white shadow-[0_0_20px_rgba(46,91,255,0.2)]"
          >
            <span>COALESCING_MUTEX</span>
            <span className="text-primary-signal font-bold">{t('sfMap')}</span>
          </m.div>

          <div aria-hidden="true" className="flex h-5 items-center">
            <span className="text-status-success">↓</span>
          </div>

          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex w-full items-center justify-between rounded-xl border border-status-success/40 bg-status-success/10 p-3.5 font-bold text-status-success shadow-[0_0_15px_rgba(16,185,129,0.15)]"
          >
            <span>RESOLVED_READ</span>
            <span>{t('sfDb')}</span>
          </m.div>
        </div>

        <span className="text-[10px] text-zinc-500 border-t border-white/5 pt-3">
          GUARANTEE: ZERO_CACHE_STAMPEDE_DURING_SPIKES
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const CircuitBreakerPanel = () => {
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
          <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] text-zinc-400 border border-white/10">
            {t('cbBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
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

        <span className="text-[10px] text-zinc-500 border-t border-white/5 pt-3">
          FALLBACK_STRATEGY: GRACEFUL_DEGRADATION_DIRECT_TO_POSTGRES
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
        <span className="text-[11px] text-zinc-400 font-medium">{t('hygienePurge')}</span>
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
          <SingleflightPanel />
          <CircuitBreakerPanel />
        </div>

        <StartupHygieneBar />
      </Stagger>
    </section>
  );
};
