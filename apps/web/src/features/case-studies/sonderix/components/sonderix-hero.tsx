'use client';

import { useTranslations } from 'next-intl';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_90%)]"
  />
);

export const SonderixHero = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <section
      id="sonderix-hero"
      aria-label="Sonderix Core Hero Overview"
      className="relative flex min-h-220 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />

      <div className="absolute right-6 top-6 z-10 font-mono text-[10px] text-zinc-600 sm:text-xs">
        <span>[ {t('ref')} ]</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 bottom-12 z-0 hidden select-none font-clash text-[280px] font-bold leading-none text-white/10 lg:block"
      >
        [02]
      </div>

      <div className="relative z-10 flex w-full flex-col items-center pt-8 text-center sm:pt-12">
        <h1 className="relative inline-block font-clash text-5xl font-extrabold uppercase tracking-tight text-white select-none sm:text-7xl lg:text-[140px] lg:leading-none">
          <span className="relative z-10">{t('title')}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-40 mix-blend-multiply [background-image:radial-gradient(#000_1px,transparent_1px)] [background-size:3px_3px]"
          />
        </h1>
      </div>
    </section>
  );
};
