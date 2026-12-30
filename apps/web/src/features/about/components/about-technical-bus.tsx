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
              color="#4D73FF"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col gap-3"
            >
              <span className="font-bold text-primary-signal">{t('bus1')}</span>
              <span className="text-white">TypeScript (Strict) {'//'} Hono (Edge)</span>
              <span className="text-zinc-300">Node.js (V8) {'//'} Serverless Workers</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col gap-3"
            >
              <span className="font-bold text-primary-signal">{t('bus2')}</span>
              <span className="text-white">Hexagonal Architecture {'//'} Outbox Pattern</span>
              <span className="text-zinc-300">Domain-Driven Design {'//'} DI Containers</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col gap-3"
            >
              <span className="font-bold text-primary-signal">{t('bus3')}</span>
              <span className="text-white">PASETO v4 (Ed25519) {'//'} ClickHouse</span>
              <span className="text-zinc-300">Fail-Closed Verification {'//'} Drizzle ORM</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="h-full"
              contentClassName="p-6 font-mono text-xs flex flex-col gap-3"
            >
              <span className="font-bold text-status-success">{t('bus4')}</span>
              <span className="text-white">Structured Telemetry {'//'} Automated CI Gates</span>
              <span className="text-zinc-300">Deterministic Gates {'//'} Cloudflare Workers</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
