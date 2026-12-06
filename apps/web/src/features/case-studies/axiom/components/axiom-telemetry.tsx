'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AxiomTelemetrySection = () => {
  const t = useTranslations('axiom.telemetry');

  return (
    <section
      id="axiom-telemetry"
      aria-label="Axiom Edge Runtime Bounds & Constraints"
      className="relative flex w-full flex-col gap-6 sm:gap-8 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-6 sm:gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase">{t('isolateTitle')}</span>
                <StatusBeacon variant="primary" size="sm" pulse />
              </div>
              <p className="font-sans text-xs leading-relaxed text-zinc-300">{t('isolateDesc')}</p>
              <span className="text-xs font-bold text-primary-signal">{t('isolateMetric')}</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase">{t('cryptoTitle')}</span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <p className="font-sans text-xs leading-relaxed text-zinc-300">{t('cryptoDesc')}</p>
              <span className="text-xs font-bold text-status-success">{t('cryptoMetric')}</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase">{t('auditTitle')}</span>
                <StatusBeacon variant="primary" size="sm" />
              </div>
              <p className="font-sans text-xs leading-relaxed text-zinc-300">{t('auditDesc')}</p>
              <span className="text-xs font-bold text-zinc-300">{t('auditMetric')}</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
