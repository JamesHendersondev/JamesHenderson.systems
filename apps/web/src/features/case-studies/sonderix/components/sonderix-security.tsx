'use client';

import { useTranslations } from 'next-intl';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const RotationStatePanel = () => {
  const t = useTranslations('sonderix.security');

  return (
    <AnimatedBorder
      duration={5}
      color="#2E5BFF"
      className="w-full"
      contentClassName="flex flex-col gap-5 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('rotationTitle')}
        </span>
        <span className="text-[10px] font-bold text-primary-signal">{t('rotationBadge')}</span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/2 p-3">
          <span className="text-zinc-400">{t('step1Label')}</span>
          <span className="font-semibold text-white">{t('step1Val')}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-primary-signal/40 bg-primary-signal/10 p-3">
          <span className="text-primary-signal">{t('step2Label')}</span>
          <span className="font-semibold text-white">{t('step2Val')}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-status-error/30 bg-status-error/5 p-3">
          <span className="text-status-error">{t('step3Label')}</span>
          <span className="font-semibold text-white">{t('step3Val')}</span>
        </div>
      </div>
    </AnimatedBorder>
  );
};

const AdaptiveSecurityPanel = () => {
  const t = useTranslations('sonderix.security');

  return (
    <AnimatedBorder
      duration={5}
      color="#ffffff"
      className="w-full"
      contentClassName="flex flex-col gap-5 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('adaptiveTitle')}
        </span>
        <span className="text-[10px] text-zinc-400">{t('adaptiveBadge')}</span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/2 p-3">
          <span className="text-zinc-400">{t('geoLabel')}</span>
          <span className="font-semibold text-status-warning">{t('geoVal')}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/2 p-3">
          <span className="text-zinc-400">{t('lock1Label')}</span>
          <span className="font-semibold text-status-warning">{t('lock1Val')}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-status-error/30 bg-status-error/5 p-3">
          <span className="text-status-error">{t('lock2Label')}</span>
          <span className="font-semibold text-white">{t('lock2Val')}</span>
        </div>
      </div>
    </AnimatedBorder>
  );
};

const JwksDiscoveryBar = () => {
  const t = useTranslations('sonderix.security');

  return (
    <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/10 bg-black px-5 py-4 font-mono text-xs sm:flex-row sm:items-center">
      <div className="flex items-center gap-2.5 text-status-success">
        <StatusBeacon variant="success" size="sm" pulse />
        <span className="font-semibold">{t('jwksLabel')}</span>
      </div>
      <span className="text-[11px] text-zinc-400">{t('jwksMeta')}</span>
    </div>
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
        <RotationStatePanel />
        <AdaptiveSecurityPanel />
      </div>

      <JwksDiscoveryBar />
    </section>
  );
};
