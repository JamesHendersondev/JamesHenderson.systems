'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

const IdempotencyMutexChamber = () => {
  const t = useTranslations('sonderix.idempotency');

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
            {'//'} <BreakableHeading text={t('mutex.title')} />
          </span>
          <span className="max-w-full rounded bg-primary-signal/15 px-2.5 py-1 text-xs font-bold text-primary-signal border border-primary-signal/30 wrap-anywhere">
            <BreakableHeading text={t('mutex.tag')} />
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-3.5 shadow-[0_0_15px_rgba(77,115,255,0.15)]">
            <span className="text-xs text-primary-signal uppercase font-bold wrap-anywhere">
              {t('mutex.headerLabel')}
            </span>
            <StatusBeacon variant="primary" size="sm" pulse />
          </div>
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/2 p-3 text-zinc-300"
          >
            <span>{t('mutex.firstReq')}</span>
            <span className="shrink-0 text-status-success font-bold">201_CREATED</span>
          </m.div>
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-status-success/40 bg-status-success/5 p-3 text-status-success font-bold"
          >
            <span>{t('mutex.retryReq')}</span>
            <span className="shrink-0 rounded bg-status-success/20 px-2 py-0.5 text-xs">
              {t('mutex.retryBadge')}
            </span>
          </m.div>
        </div>
        <span className="border-t border-white/5 pt-3 text-xs text-zinc-300 font-semibold wrap-anywhere">
          <BreakableHeading text={t('mutex.guarantee')} />
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const TieredRateLimiterMatrix = () => {
  const t = useTranslations('sonderix.idempotency');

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
            {'//'} <BreakableHeading text={t('ratelimit.title')} />
          </span>
          <span className="max-w-full rounded bg-white/5 px-2.5 py-1 text-xs text-zinc-300 border border-white/10 wrap-anywhere">
            <BreakableHeading text={t('ratelimit.tag')} />
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <m.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/2 p-3"
          >
            <span className="text-xs text-zinc-400 uppercase">{t('ratelimit.tier1Label')}</span>
            <span className="font-bold text-white text-xs">{t('ratelimit.tier1')}</span>
          </m.div>
          <m.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/2 p-3"
          >
            <span className="text-xs text-zinc-400 uppercase">{t('ratelimit.tier2Label')}</span>
            <span className="font-bold text-white text-xs">{t('ratelimit.tier2')}</span>
          </m.div>
          <m.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-status-warning/40 bg-status-warning/5 p-3"
          >
            <span className="text-xs text-status-warning uppercase font-semibold">
              {t('ratelimit.tier3Label')}
            </span>
            <span className="font-bold text-white text-xs">{t('ratelimit.tier3')}</span>
          </m.div>
          <m.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-status-error/40 bg-status-error/5 p-3"
          >
            <span className="text-xs text-status-error uppercase font-semibold">
              {t('ratelimit.tier4Label')}
            </span>
            <span className="font-bold text-white text-xs">{t('ratelimit.tier4')}</span>
          </m.div>
        </div>
        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400 wrap-break-word">
          {t('ratelimit.headersFooter')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const WebhookResilienceBar = () => {
  const t = useTranslations('sonderix.idempotency');

  return (
    <StaggerItem variant="fade">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5 text-status-success">
          <StatusBeacon variant="success" size="sm" pulse />
          <span className="font-semibold text-white uppercase wrap-anywhere">
            <BreakableHeading text={t('webhook.label')} />
          </span>
        </div>
        <span className="text-xs font-medium text-zinc-400 wrap-anywhere">{t('webhook.meta')}</span>
      </div>
    </StaggerItem>
  );
};

export const SonderixIdempotencySection = () => {
  const t = useTranslations('sonderix.idempotency');

  return (
    <section
      id="sonderix-idempotency"
      aria-label="Sonderix Idempotency Mutex and 4-Tier Rate Limiting"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-5 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <IdempotencyMutexChamber />
          <TieredRateLimiterMatrix />
        </div>
        <WebhookResilienceBar />
      </Stagger>
    </section>
  );
};
