'use client';

import { useTranslations } from 'next-intl';

export const SonderixCapabilitiesSection = () => {
  const t = useTranslations('sonderix.capabilities');

  return (
    <section
      id="sonderix-capabilities"
      aria-label="Sonderix System Capabilities"
      className="relative flex w-full flex-col gap-12 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div className="flex flex-col gap-4">
        <span className="font-mono text-xs text-primary-signal uppercase">[ {t('eyebrow')} ]</span>
        <h2 className="font-clash text-4xl font-bold leading-none text-white uppercase sm:text-6xl">
          {t('titleLine1')}
          <br />
          {t('titleLine2')}
          <br />
          {t('titleLine3')}
        </h2>
      </div>
    </section>
  );
};
