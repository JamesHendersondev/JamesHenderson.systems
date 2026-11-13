'use client';

import { useTranslations } from 'next-intl';
import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

export const AxiomMotherboardSection = () => {
  const t = useTranslations('axiom.motherboard');

  return (
    <section
      id="axiom-motherboard"
      aria-label="Axiom System Motherboard Topology"
      className="relative flex w-full flex-col gap-8 pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
      </Stagger>
    </section>
  );
};
