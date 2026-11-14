'use client';

import { useTranslations } from 'next-intl';

const STACK_CHIPS = ['Express', 'PostgreSQL', 'Redis', 'Stripe', 'Prisma'] as const;

export const SonderixCapabilitiesSection = () => {
  const t = useTranslations('sonderix.capabilities');

  return (
    <section
      id="sonderix-capabilities"
      aria-label="Sonderix System Capabilities"
      className="relative flex w-full flex-col gap-12 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-primary-signal uppercase">
              [ {t('eyebrow')} ]
            </span>
            <h2 className="font-clash text-4xl font-bold leading-none text-white uppercase sm:text-6xl">
              {t('titleLine1')}
              <br />
              {t('titleLine2')}
              <br />
              {t('titleLine3')}
            </h2>
          </div>

          <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t('description')}
          </p>

          <div className="flex flex-wrap gap-2">
            {STACK_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-sm border border-white/10 bg-black px-3 py-1.5 font-mono text-xs text-white"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
