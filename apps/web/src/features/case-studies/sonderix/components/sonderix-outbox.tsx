'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';

const OutboxSchemaWatermark = () => (
  <pre
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-4 z-0 hidden -translate-x-1/2 select-none font-mono text-xs leading-4 text-white opacity-10 blur-[0.4px] lg:block"
  >
    {`model CacheInvalidationEvent {
  id        String   @id @default(uuid())
  keys      String[]
  status    Status   @default(PENDING)
  createdAt DateTime @default(now())
}`}
  </pre>
);

const Bus01PostgresTrack = () => {
  const t = useTranslations('sonderix.outbox');

  return (
    <div className="relative flex flex-col gap-2 font-mono">
      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-white">
          <span className="size-2 rounded-full bg-zinc-300" />[ {t('txInit')} ]
        </span>
        <span className="text-zinc-500">[ {t('bus1')} ]</span>
        <span className="flex items-center gap-1.5 text-white">
          <span className="size-2 rounded-full bg-primary-signal" />[ {t('eventLogged')} ]
        </span>
      </div>
      <div className="h-px w-full bg-white/20 shadow-[0_0_6px_rgba(255,255,255,0.2)]" />
    </div>
  );
};

const CHEVRONS = ['>', '>', '>', '>', '>', '>', '>', '>', '>', '>', '>', '>'];

const Bus02RedisTrack = () => {
  const t = useTranslations('sonderix.outbox');

  return (
    <div className="relative flex flex-col gap-2 font-mono">
      <div className="relative flex h-7 items-center overflow-hidden rounded-md bg-primary-signal/5 px-2">
        <div className="h-px w-full bg-primary-signal shadow-[0_0_8px_#2E5BFF]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-between px-4 text-xs font-bold text-status-success/80 select-none"
        >
          {CHEVRONS.map((ch, idx) => (
            <m.span
              // biome-ignore lint/suspicious/noArrayIndexKey: Fixed decorative chevron track
              key={idx}
              animate={{ opacity: [0.3, 1, 0.3], x: [0, 4, 0] }}
              transition={{
                duration: 1.6,
                repeat: Number.POSITIVE_INFINITY,
                delay: idx * 0.12,
                ease: 'easeInOut',
              }}
            >
              {ch}
            </m.span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-zinc-500">[ {t('bus2')} ]</span>
        <span className="flex items-center gap-1.5 text-white">
          <span className="size-2 rounded-full bg-status-success" />[ {t('cachePurged')} ]
        </span>
      </div>
    </div>
  );
};

const OutboxTelemetryCard = () => {
  const t = useTranslations('sonderix.outbox');

  return (
    <m.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="mt-2 flex flex-col gap-1 self-end rounded-xl border border-primary-signal bg-black/95 px-6 py-4 font-mono text-xs leading-relaxed text-white shadow-[0_0_24px_rgba(46,91,255,0.25)] backdrop-blur-md"
    >
      <div className="flex items-center gap-2 text-zinc-400 border-b border-white/5 pb-1">
        <StatusBeacon variant="success" size="sm" pulse />
        <span>
          {'//'} {t('liveTelemetry')}
        </span>
      </div>
      <div>[ {t('outboxId')} ]</div>
      <div>[ {t('latency')} ]</div>
      <div className="text-status-success font-bold">
        [ {t('syncLabel')} {t('syncStatus')} ]
      </div>
    </m.div>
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
      <Stagger trigger="view" className="flex flex-col gap-10">
        <StaggerItem variant="slide" className="flex max-w-xl flex-col gap-4">
          <span className="font-mono text-xs font-semibold text-primary-signal uppercase tracking-widest">
            [ {t('eyebrow')} ]
          </span>
          <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
            {t('title')}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>

        <StaggerItem
          variant="rise"
          className="relative flex flex-col items-center gap-8 pt-4 lg:flex-row lg:items-center lg:gap-0"
        >
          <div className="relative z-10 size-52 shrink-0 sm:size-64">
            <Image
              src="/images/case-studies/sonderix/atomic-core.png"
              alt="Sonderix Atomic Outbox Solenoid Core"
              fill
              sizes="256px"
              className="object-contain"
            />
          </div>
          <div className="relative flex w-full flex-1 flex-col gap-8 font-mono lg:pl-6">
            <OutboxSchemaWatermark />
            <Bus01PostgresTrack />
            <Bus02RedisTrack />
            <OutboxTelemetryCard />
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
