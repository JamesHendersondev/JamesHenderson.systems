'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

const HaversineVelocityModule = () => {
  const t = useTranslations('axiom.defense');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <AnimatedBorder
        duration={5}
        color="#2E5BFF"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-4 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
          <span className="font-bold text-white uppercase tracking-wider text-xs sm:text-sm break-words [overflow-wrap:anywhere]">
            {'//'} {t('travel.title')}
          </span>
          <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30 self-start sm:self-auto">
            {t('travel.tag')}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 sm:p-3.5">
            <span className="text-zinc-300 text-[11px] sm:text-xs">{t('travel.origin')}</span>
            <span className="text-zinc-400">{'->'}</span>
            <span className="text-status-warning font-bold text-[11px] sm:text-xs">
              {t('travel.dest')}
            </span>
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-status-error/40 bg-status-error/5 p-4 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-400">{t('travel.delta')}</span>
              <StatusBeacon variant="error" size="sm" pulse />
            </div>
            <span className="font-clash text-xl sm:text-2xl font-extrabold text-status-error tracking-wider break-words">
              {t('travel.velocity')}
            </span>
            <span className="text-[10px] text-status-error font-semibold">
              {t('travel.threshold')}
            </span>
          </div>
        </div>
        <span className="border-t border-white/5 pt-3 text-[10px] text-status-success font-semibold">
          {t('travel.status')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const HibpBreachScannerModule = () => {
  const t = useTranslations('axiom.defense');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-4 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
          <span className="font-bold text-white uppercase tracking-wider text-xs sm:text-sm break-words [overflow-wrap:anywhere]">
            {'//'} {t('breach.title')}
          </span>
          <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300 border border-white/10 self-start sm:self-auto">
            {t('breach.tag')}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1 rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-3 sm:p-3.5">
            <span className="text-[10px] text-primary-signal">{t('breach.prefixLabel')}</span>
            <span className="font-bold text-white tracking-widest">{t('breach.prefixVal')}</span>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3 sm:p-3.5">
            <span className="text-[10px] text-zinc-400">{t('breach.suffixLabel')}</span>
            <span className="text-zinc-200">{t('breach.suffixVal')}</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-black/60 p-3 text-[10px] text-zinc-400">
            <span>{t('breach.dbScan')}</span>
            <StatusBeacon variant="success" size="sm" />
          </div>
        </div>
        <span className="border-t border-white/5 pt-3 text-[10px] text-status-success font-semibold">
          {t('breach.status')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const SlidingWindowLockoutBar = () => {
  const t = useTranslations('axiom.defense');

  return (
    <StaggerItem variant="fade">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-4 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5 text-status-warning">
          <StatusBeacon variant="warning" size="sm" pulse />
          <span className="font-semibold text-white uppercase">{t('lockout.label')}</span>
        </div>
        <span className="text-[11px] font-medium text-zinc-400">{t('lockout.detail')}</span>
      </div>
    </StaggerItem>
  );
};

export const AxiomActiveDefenseSection = () => {
  const t = useTranslations('axiom.defense');

  return (
    <section
      id="axiom-active-defense"
      aria-label="Axiom Impossible Travel and Active Credential Defense"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <HaversineVelocityModule />
          <HibpBreachScannerModule />
        </div>
        <SlidingWindowLockoutBar />
      </Stagger>
    </section>
  );
};
