'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const RotationTimelinePanel = () => {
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
          <span className="font-bold text-white uppercase tracking-wider">
            {'//'} {t('rotationTitle')}
          </span>
          <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30">
            {t('rotationBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5"
          >
            <span className="text-[10px] text-zinc-500 uppercase">{t('step1Label')}</span>
            <span className="font-semibold text-white">{t('step1Val')}</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-3.5 shadow-[0_0_15px_rgba(46,91,255,0.15)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-primary-signal uppercase">{t('step2Label')}</span>
              <StatusBeacon variant="primary" size="sm" pulse />
            </div>
            <span className="font-semibold text-white">{t('step2Val')}</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-status-error/40 bg-status-error/5 p-3.5"
          >
            <span className="text-[10px] text-status-error uppercase">{t('step3Label')}</span>
            <span className="font-semibold text-white">{t('step3Val')}</span>
          </m.div>
        </div>

        <span className="text-[10px] text-zinc-500 border-t border-white/5 pt-3">
          REVOCATION: REPLAY_ATTACK_NULLIFIES_ENTIRE_SESSION_CHAIN
        </span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const AdaptiveDefensePanel = () => {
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
          <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] text-zinc-400 border border-white/10">
            {t('adaptiveBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5"
          >
            <span className="text-[10px] text-zinc-500 uppercase">{t('geoLabel')}</span>
            <span className="font-semibold text-status-warning">{t('geoVal')}</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-status-warning/30 bg-status-warning/5 p-3.5"
          >
            <span className="text-[10px] text-status-warning uppercase">{t('lock1Label')}</span>
            <span className="font-semibold text-white">{t('lock1Val')}</span>
          </m.div>

          <m.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col gap-1 rounded-xl border border-status-error/40 bg-status-error/10 p-3.5"
          >
            <span className="text-[10px] text-status-error uppercase">{t('lock2Label')}</span>
            <span className="font-semibold text-white">{t('lock2Val')}</span>
          </m.div>
        </div>

        <span className="text-[10px] text-zinc-500 border-t border-white/5 pt-3">
          ENFORCEMENT: RATE_LIMITER_SLIDING_WINDOW_REDIS_LUA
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
        <span className="text-[11px] text-zinc-400 font-medium">{t('jwksMeta')}</span>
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
          <RotationTimelinePanel />
          <AdaptiveDefensePanel />
        </div>

        <JwksDiscoveryBar />
      </Stagger>
    </section>
  );
};
