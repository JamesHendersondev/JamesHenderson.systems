'use client';

import { useTranslations } from 'next-intl';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const SingleflightPanel = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <AnimatedBorder
      duration={5}
      color="#2E5BFF"
      className="w-full"
      contentClassName="flex flex-col gap-5 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('sfTitle')}
        </span>
        <span className="text-[10px] font-bold text-primary-signal">{t('sfBadge')}</span>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <div className="w-full rounded-lg border border-white/10 bg-white/2 p-3 text-zinc-300">
          {t('sfIngress')}
        </div>
        <span className="text-primary-signal">↓</span>
        <div className="w-full rounded-lg border border-primary-signal/50 bg-primary-signal/10 p-3 font-semibold text-white">
          {t('sfMap')}
        </div>
        <span className="text-status-success">↓</span>
        <div className="w-full rounded-lg border border-status-success/40 bg-status-success/10 p-3 font-bold text-status-success">
          {t('sfDb')}
        </div>
      </div>
    </AnimatedBorder>
  );
};

const CircuitBreakerPanel = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <AnimatedBorder
      duration={5}
      color="#ffffff"
      className="w-full"
      contentClassName="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('cbTitle')}
        </span>
        <span className="text-[10px] text-zinc-400">{t('cbBadge')}</span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-lg border border-status-success/40 bg-status-success/10 p-3 font-bold text-status-success">
          <span>STATE_01</span>
          <span>[ {t('cbClosed')} ]</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-status-error/40 bg-status-error/10 p-3 font-bold text-status-error">
          <span>STATE_02</span>
          <span>[ {t('cbOpen')} ]</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-status-warning/40 bg-status-warning/10 p-3 font-bold text-status-warning">
          <span>STATE_03</span>
          <span>[ {t('cbHalf')} ]</span>
        </div>
      </div>
    </AnimatedBorder>
  );
};

const StartupHygieneBar = () => {
  const t = useTranslations('sonderix.resilience');

  return (
    <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/10 bg-black px-5 py-4 font-mono text-xs sm:flex-row sm:items-center">
      <div className="flex items-center gap-2.5 text-primary-signal">
        <StatusBeacon variant="primary" size="sm" pulse />
        <span className="font-semibold">{t('hygieneWarm')}</span>
      </div>
      <span className="text-[11px] text-zinc-400">{t('hygienePurge')}</span>
    </div>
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
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="font-mono text-xs text-primary-signal uppercase">[ {t('eyebrow')} ]</span>
        <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
          {t('title')}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
          {t('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SingleflightPanel />
        <CircuitBreakerPanel />
      </div>

      <StartupHygieneBar />
    </section>
  );
};
