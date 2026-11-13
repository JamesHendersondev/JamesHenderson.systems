'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

const LatencyHeartbeatCard = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <StaggerItem variant="rise" className="flex-1">
      <div className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black p-6">
        <span className="font-mono text-xs font-bold text-white uppercase">[ {t('latency')} ]</span>
        <span className="font-clash text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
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

export const AxiomTelemetrySection = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <section
      id="axiom-telemetry"
      aria-label="Axiom Live Edge Telemetry Dashboard"
      className="relative flex w-full flex-col gap-8 pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LatencyHeartbeatCard />
          </div>
        </div>
      </Stagger>
    </section>
  );
};
