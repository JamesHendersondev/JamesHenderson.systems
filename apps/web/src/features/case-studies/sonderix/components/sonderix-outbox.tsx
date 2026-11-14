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

const Bus01PostgresTrack = () => {
  const t = useTranslations('sonderix.outbox');

  return (
    <div className="relative flex flex-col gap-2">
      <div className="flex items-center justify-between text-[10px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-white">
          <span className="size-2 rounded-full bg-zinc-300" />[ {t('txInit')} ]
        </span>
        <span className="text-zinc-500">[ {t('bus1')} ]</span>
        <span className="flex items-center gap-1.5 text-white">
          <span className="size-2 rounded-full bg-primary-signal" />[ {t('eventLogged')} ]
        </span>
      </div>
      <div className="h-px w-full bg-white/20" />
    </div>
  );
};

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
        <div className="relative flex w-full flex-1 flex-col gap-8 font-mono lg:pl-4">
          <OutboxSchemaWatermark />
          <Bus01PostgresTrack />
        </div>
      </div>
    </section>
  );
};
