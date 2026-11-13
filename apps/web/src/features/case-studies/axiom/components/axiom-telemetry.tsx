'use client';

import { useTranslations } from 'next-intl';
import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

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
      </Stagger>
    </section>
  );
};
