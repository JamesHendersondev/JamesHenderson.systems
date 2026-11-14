'use client';

import { useTranslations } from 'next-intl';
export const SonderixHero = () => {
  const t = useTranslations('sonderix.hero');

  return (
    <section
      id="sonderix-hero"
      aria-label="Sonderix Core Hero Overview"
      className="relative flex min-h-220 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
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
