'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const RotationModule = () => {
  const t = useTranslations('sonderix.security');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <AnimatedBorder
        duration={5}
        color="#2E5BFF"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white uppercase tracking-wider">
              {'//'} {t('rotationTitle')}
            </span>
          </div>
          <span className="rounded-md border border-primary-signal/40 bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal">
            {t('rotationBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3.5">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-zinc-500 uppercase">{t('step1Label')}</span>
              <span className="font-bold text-white">{t('step1Val')}</span>
            </div>
            <StatusBeacon variant="success" size="sm" pulse />
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-primary-signal/40 bg-primary-signal/5 p-4 shadow-signal-glow">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-primary-signal uppercase">{t('step2Label')}</span>
              <span className="font-bold text-status-success">{'[ ACTIVE // 10.00s ]'}</span>
            </div>
            <span className="text-[11px] text-zinc-300">{t('step2Val')}</span>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <m.div
                initial={{ width: '100%' }}
                animate={{ width: ['100%', '0%'] }}
                transition={{
                  duration: 10,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'linear',
                }}
                className="h-full bg-primary-signal"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-status-error/40 bg-status-error/5 p-3.5 text-[11px]">
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-status-error uppercase">{t('step3Label')}</span>
              <span className="text-[10px] text-zinc-400">
                FAMILY_REVOCATION: CASCADE_INVALIDATION
              </span>
            </div>
            <span className="rounded bg-status-error/20 px-2 py-0.5 text-[10px] font-bold text-status-error">
              LOCKED
            </span>
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
          ATOMIC: RACE-CONDITION MITIGATION VIA IN-MEMORY REDIS GRACE LOCK
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const AdaptiveDefenseModule = () => {
  const t = useTranslations('sonderix.security');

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
            {'//'} {t('adaptiveTitle')}
          </span>
          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300">
            {t('adaptiveBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-xl border border-status-warning/40 bg-status-warning/5 p-3.5">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-zinc-400 uppercase">{t('geoLabel')}</span>
              <span className="font-bold text-status-warning">{t('geoVal')}</span>
            </div>
            <StatusBeacon variant="warning" size="sm" pulse />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/2 p-3.5">
              <span className="text-[10px] text-zinc-400 uppercase">{t('lock1Label')}</span>
              <span className="text-xs font-bold text-white">{t('lock1Val')}</span>
              <span className="text-[9px] text-zinc-500">IP_RATE_LIMITED</span>
            </div>

            <div className="flex flex-col justify-between gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-3.5 shadow-[0_0_15px_rgba(239,68,68,0.15)]">
              <span className="text-[10px] text-status-error uppercase">{t('lock2Label')}</span>
              <span className="text-xs font-bold text-white">{t('lock2Val')}</span>
              <span className="text-[9px] text-status-error">CRITICAL_REVOKE</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/60 p-3 text-[10px] text-zinc-400">
            BURST_PROTECTION: SLIDING_WINDOW_LOG_REDIS_LUA_SCRIPT
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
          DEFENSE_IN_DEPTH: DISTRIBUTED BRUTE-FORCE RATE LIMITER
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const JwksDiscoveryBar = () => {
  const t = useTranslations('sonderix.security');

  return (
    <StaggerItem variant="fade">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5 text-status-success">
          <StatusBeacon variant="success" size="sm" pulse />
          <span className="font-semibold text-white uppercase">{t('jwksLabel')}</span>
        </div>
        <span className="text-[11px] font-medium text-zinc-400">{t('jwksMeta')}</span>
      </div>
    </StaggerItem>
  );
};

export const SonderixSecuritySection = () => {
  const t = useTranslations('sonderix.security');

  return (
    <section
      id="sonderix-security"
      aria-label="Sonderix Adaptive Security and Token Rotation"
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
          <RotationModule />
          <AdaptiveDefenseModule />
        </div>

        <JwksDiscoveryBar />
      </Stagger>
    </section>
  );
};
