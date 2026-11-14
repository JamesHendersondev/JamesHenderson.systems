'use client';

import { useTranslations } from 'next-intl';
import { AnimatedBorder } from '@/components/ui';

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
    </AnimatedBorder>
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
      </div>
    </section>
  );
};
