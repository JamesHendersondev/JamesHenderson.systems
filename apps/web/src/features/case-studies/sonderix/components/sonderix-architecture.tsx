'use client';

import { useTranslations } from 'next-intl';

// ── NEW IN THIS CHUNK ──────────────────────────────
export const SonderixArchitectureSection = () => {
  const t = useTranslations('sonderix.architecture');

  return (
    <section
      id="sonderix-architecture"
      aria-label="Sonderix Hexagonal Boundaries and Verification"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="font-mono text-xs text-primary-signal uppercase">[ {t('eyebrow')} ]</span>
        <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
          {t('title')}
        </h2>
      </div>
    </section>
  );
};
