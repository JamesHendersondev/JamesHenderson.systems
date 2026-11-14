'use client';

import { useTranslations } from 'next-intl';
import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2" />
      </Stagger>
    </section>
  );
};
