'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

interface StageCardProps {
  readonly tag: string;
  readonly title: string;
  readonly desc: string;
  readonly index: number;
}

const StageCard = ({ tag, title, desc, index }: StageCardProps) => (
  <StaggerItem variant="rise" className="flex-1 min-w-0">
    <div className="relative flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-5 sm:p-6 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold text-primary-signal uppercase">{tag}</span>
        <span className="font-mono text-xs text-zinc-600">0{index + 1}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="font-clash text-lg font-bold uppercase text-white sm:text-xl">{title}</h4>
        <p className="font-sans text-xs leading-relaxed text-zinc-400">{desc}</p>
      </div>
      <div className="flex items-center gap-2 border-t border-white/5 pt-3 font-mono text-[10px] text-status-success">
        <StatusBeacon variant="success" size="sm" pulse />
        <span>REPLICA_HEALTH: 100%</span>
      </div>
    </div>
  </StaggerItem>
);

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

        <AnimatedBorder
          duration={6}
          color="#2E5BFF"
          className="w-full"
          contentClassName="relative flex flex-col gap-8 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
        >
          <div className="flex flex-col gap-2 font-mono text-xs">
            <span className="text-zinc-500 uppercase">TOPOLOGY_FLOW/ / EDGE_ISOLATE_PIPELINE</span>
            <div className="h-px w-full bg-[linear-gradient(to_right,rgba(46,91,255,0.6),transparent)]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StageCard
              tag={t('stages.ingress.tag')}
              title={t('stages.ingress.title')}
              desc={t('stages.ingress.desc')}
              index={0}
            />
            <StageCard
              tag={t('stages.isolate.tag')}
              title={t('stages.isolate.title')}
              desc={t('stages.isolate.desc')}
              index={1}
            />
            <StageCard
              tag={t('stages.persistence.tag')}
              title={t('stages.persistence.title')}
              desc={t('stages.persistence.desc')}
              index={2}
            />
            <StageCard
              tag={t('stages.telemetry.tag')}
              title={t('stages.telemetry.title')}
              desc={t('stages.telemetry.desc')}
              index={3}
            />
          </div>
        </AnimatedBorder>
      </Stagger>
    </section>
  );
};
