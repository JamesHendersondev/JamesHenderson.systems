'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const OutboxSchemaWatermark = () => (
  <pre
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-4 z-0 hidden -translate-x-1/2 select-none font-mono text-xs leading-4 text-white opacity-10 lg:block"
  >
    {`model CacheInvalidationEvent {
  id     String @id
  keys   String[]
  status Status @default(PENDING)
}`}
  </pre>
);

export const SonderixOutboxSection = () => {
  const t = useTranslations('sonderix.outbox');

  return (
    <section
      id="sonderix-outbox"
      aria-label="Sonderix Atomic Outbox Resilience Protocol"
      className="relative flex w-full flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div className="flex max-w-xl flex-col gap-4">
        <span className="font-mono text-xs text-primary-signal uppercase">[ {t('eyebrow')} ]</span>
        <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
          {t('title')}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
          {t('description')}
        </p>
      </div>

      <div className="relative flex flex-col items-center gap-8 pt-4 lg:flex-row lg:items-center lg:gap-0">
        <div className="relative z-10 size-52 shrink-0 sm:size-64">
          <Image
            src="/images/case-studies/sonderix/atomic-core.png"
            alt="Sonderix Atomic Outbox Solenoid Core"
            fill
            sizes="256px"
            className="object-contain"
          />
        </div>
        <div className="relative flex w-full flex-1 flex-col gap-6 font-mono">
          <OutboxSchemaWatermark />
        </div>
      </div>
    </section>
  );
};
