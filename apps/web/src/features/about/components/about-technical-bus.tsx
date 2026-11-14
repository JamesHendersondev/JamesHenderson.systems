'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

export const AboutTechnicalBus = () => {
  const t = useTranslations('about.technicalBus');

  return (
    <section
      id="about-technical-bus"
      aria-label="System Hardware Synapse Topology"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col gap-3"
            >
              <span className="font-bold text-primary-signal">{t('bus1')}</span>
              <span className="text-white">TypeScript (Strict) {'//'} Hono (Edge)</span>
              <span className="text-zinc-400">Node.js (V8) {'//'} WebSockets</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
