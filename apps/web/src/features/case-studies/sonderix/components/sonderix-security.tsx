'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, StatusBeacon } from '@/components/ui';

const RotationModule = () => {
  const t = useTranslations('sonderix.security');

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
            {'//'} <BreakableHeading text={t('rotationTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-primary-signal/40 bg-primary-signal/15 px-2.5 py-1 text-xs font-bold text-primary-signal">
            {t('rotationBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/2 p-3.5">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-xs text-zinc-400 uppercase">{t('step1Label')}</span>
              <span className="font-bold text-white">{t('step1Val')}</span>
            </div>
            <StatusBeacon variant="success" size="sm" pulse />
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-primary-signal/40 bg-primary-signal/5 p-4 shadow-signal-glow">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-primary-signal uppercase">{t('step2Label')}</span>
              <span className="shrink-0 font-bold text-status-success">{t('activeGrace')}</span>
            </div>
            <span className="text-xs text-zinc-300 wrap-break-word">{t('step2Val')}</span>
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

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-error/40 bg-status-error/5 p-3.5 text-xs">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="font-semibold text-status-error uppercase">{t('step3Label')}</span>
              <span className="text-xs text-zinc-400 wrap-anywhere">
                <BreakableHeading text={t('step3Meta')} />
              </span>
            </div>
            <span className="shrink-0 rounded bg-status-error/20 px-2 py-0.5 text-xs font-bold text-status-error">
              {t('step3Status')}
            </span>
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">
          {t('atomicFooter')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const AdaptiveDefenseModule = () => {
  const t = useTranslations('sonderix.security');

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
            {'//'} <BreakableHeading text={t('adaptiveTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300">
            {t('adaptiveBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-warning/40 bg-status-warning/5 p-3.5">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-xs text-zinc-300 uppercase">{t('geoLabel')}</span>
              <span className="font-bold text-status-warning">{t('geoVal')}</span>
            </div>
            <StatusBeacon variant="warning" size="sm" pulse />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/2 p-3.5">
              <span className="text-xs text-zinc-400 uppercase">{t('lock1Label')}</span>
              <span className="text-xs font-bold text-white">{t('lock1Val')}</span>
              <span className="text-xs text-zinc-400">{t('lock1Meta')}</span>
            </div>

            <div className="flex flex-col justify-between gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-3.5 shadow-[0_0_15px_rgba(239,68,68,0.15)]">
              <span className="text-xs text-status-error uppercase">{t('lock2Label')}</span>
              <span className="text-xs font-bold text-white wrap-break-word">{t('lock2Val')}</span>
              <span className="text-xs text-status-error">{t('lock2Meta')}</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/5 bg-black/60 p-3 text-xs text-zinc-300 wrap-anywhere">
            <BreakableHeading text={t('burstProtection')} />
          </div>
        </div>

        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">
          {t('defenseFooter')}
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
          <span className="font-semibold text-white uppercase wrap-anywhere">{t('jwksLabel')}</span>
        </div>
        <span className="text-xs font-medium text-zinc-400">{t('jwksMeta')}</span>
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
          <RotationModule />
          <AdaptiveDefenseModule />
        </div>

        <JwksDiscoveryBar />
      </Stagger>
    </section>
  );
};
