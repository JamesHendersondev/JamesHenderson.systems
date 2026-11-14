'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

const IdempotencyMutexChamber = () => {
  const t = useTranslations('sonderix.idempotency');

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
            {'//'} {t('mutex.title')}
          </span>
          <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30">
            {t('mutex.tag')}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-3.5 shadow-[0_0_15px_rgba(46,91,255,0.15)]">
            <span className="text-[10px] text-primary-signal uppercase font-bold">
              {t('mutex.headerLabel')}
            </span>
            <StatusBeacon variant="primary" size="sm" pulse />
          </div>
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-zinc-300"
          >
            <span>{t('mutex.firstReq')}</span>
            <span className="text-status-success font-bold">201_CREATED</span>
          </m.div>
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex items-center justify-between rounded-xl border border-status-success/40 bg-status-success/5 p-3 text-status-success font-bold"
          >
            <span>{t('mutex.retryReq')}</span>
            <span className="rounded bg-status-success/20 px-2 py-0.5 text-[10px]">CACHE_HIT</span>
          </m.div>
        </div>
        <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-400 font-semibold">
          {t('mutex.guarantee')}
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

export const SonderixIdempotencySection = () => {
  const t = useTranslations('sonderix.idempotency');

  return (
    <section
      id="sonderix-idempotency"
      aria-label="Sonderix Idempotency Mutex and 4-Tier Rate Limiting"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <IdempotencyMutexChamber />
        </div>
      </Stagger>
    </section>
  );
};
