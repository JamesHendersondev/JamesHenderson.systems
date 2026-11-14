'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

const LatencyHeartbeatCard = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <div className="relative flex min-h-56 sm:min-h-64 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black p-4 sm:p-6">
        <span className="font-mono text-xs font-bold text-white uppercase">[ {t('latency')} ]</span>
        <span className="font-clash text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          18.4MS
        </span>

        <div className="relative -mx-6 -mb-6 h-28 w-[calc(100%+3rem)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 100"
            preserveAspectRatio="none"
            className="size-full overflow-visible"
          >
            <defs>
              <linearGradient id="heartbeatGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E5BFF" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#2E5BFF" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M0 60 L30 50 L60 65 L90 55 L130 90 L150 50 L170 85 L180 95 L200 70 L210 95 L250 50 L270 50 L290 80 L330 60 L370 70 L400 65 L400 100 L0 100 Z"
              fill="url(#heartbeatGlow)"
            />
            <polyline
              fill="none"
              stroke="#2E5BFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="0,60 30,50 60,65 90,55 130,90 150,50 170,85 180,95 200,70 210,95 250,50 270,50 290,80 330,60 370,70 400,65"
            />
            <circle cx="180" cy="95" r="4" fill="#10B981" className="shadow-[0_0_10px_#10B981]" />
          </svg>
        </div>
      </div>
    </StaggerItem>
  );
};

const IngestionVelocityCard = () => {
  const t = useTranslations('axiom.telemetry');
  const barWidths = ['w-[95%]', 'w-[75%]', 'w-[65%]', 'w-[55%]', 'w-[48%]'];

  return (
    <StaggerItem variant="rise" className="flex-1">
      <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-4 sm:p-6 font-mono text-xs">
        <span className="font-bold text-white uppercase">[ {t('velocity')} ]</span>
        <div className="flex flex-col gap-2.5">
          {barWidths.map((w, i) => (
            <div key={w} className="flex items-center gap-3">
              <span className="w-3 text-zinc-500">{i + 1}</span>
              <div className="h-4 flex-1 rounded-xs bg-white/5">
                <div className={`h-full rounded-xs bg-primary-signal ${w}`} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-primary-signal">
          <span>{t('batchSize')}</span>
          <span>{t('flushInt')}</span>
        </div>
      </div>
    </StaggerItem>
  );
};

const MemoryFootprintCard = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <div className="flex h-full flex-col justify-between items-center gap-4 rounded-2xl border border-white/10 bg-black p-4 sm:p-6 font-mono">
        <div className="flex w-full flex-col gap-1">
          <span className="text-xs font-bold text-white uppercase">[ {t('memory')} ]</span>
          <span className="text-[10px] text-primary-signal">{t('proxyStream')}</span>
        </div>

        <div className="relative flex size-28 sm:size-32 items-center justify-center">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#27272A" strokeWidth="6" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#2E5BFF"
              strokeWidth="6"
              strokeDasharray="264"
              strokeDashoffset="227"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-clash text-2xl sm:text-3xl font-extrabold text-white">14%</span>
            <span className="text-[10px] text-zinc-500">used</span>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-primary-signal">{t('heapDelta')}</span>
      </div>
    </StaggerItem>
  );
};

const SecurityComplianceCard = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-4 sm:p-6 font-mono text-xs leading-relaxed">
        <span className="font-bold text-white uppercase">[ {t('compliance')} ]</span>
        <div className="flex flex-col gap-2.5 sm:gap-3 py-1 sm:py-2 text-[11px]">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-bold text-status-success">[ 08:15:17 ]</span>
            <span className="text-zinc-300">&gt; KMS_ROTATION_SUCCESSFUL</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-bold text-status-success">[ 08:15:18 ]</span>
            <span className="text-zinc-300">&gt; PASETO_V4_TOKEN_ISSUED [ KID: 0xAF4 ]</span>
          </div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-bold text-status-success">[ 08:15:19 ]</span>
            <span className="text-zinc-300">&gt; CLICKHOUSE_BATCH_COMMIT [ 1000 ROWS ]</span>
          </div>
        </div>
        <div className="border-t border-white/5 pt-2 text-[10px] text-zinc-500">
          LOG_INGESTION_STATUS: CONTINUOUS_STREAM
        </div>
      </div>
    </StaggerItem>
  );
};

export const AxiomTelemetrySection = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <section
      id="axiom-telemetry"
      aria-label="Axiom Live Edge Telemetry Dashboard"
      className="relative flex w-full flex-col gap-6 sm:gap-8 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-6 sm:gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LatencyHeartbeatCard />
          </div>
          <div className="lg:col-span-5">
            <IngestionVelocityCard />
          </div>
          <div className="lg:col-span-4">
            <MemoryFootprintCard />
          </div>
          <div className="lg:col-span-8">
            <SecurityComplianceCard />
          </div>
        </div>
      </Stagger>
    </section>
  );
};
