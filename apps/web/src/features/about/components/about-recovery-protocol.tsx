'use client';

import { CheckCircle2, Shield, Target, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

interface PillarCardProps {
  readonly icon: React.ReactNode;
  readonly title: string;
  readonly desc: string;
}

const PillarCard = ({ icon, title, desc }: PillarCardProps) => (
  <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/80 p-5 font-mono text-xs">
    <div className="flex items-center gap-2 text-primary-signal">
      {icon}
      <span className="font-bold uppercase tracking-wider text-white">{title}</span>
    </div>
    <p className="font-sans text-xs leading-relaxed text-zinc-300">{desc}</p>
  </div>
);

export const AboutRecoveryProtocol = () => {
  const t = useTranslations('about.recovery');

  return (
    <section
      id="about-recovery"
      aria-label="Personal Resilience and Communication Under Pressure"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <StaggerItem variant="rise">
          <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black/95 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
              <span className="font-bold text-white uppercase">[ DISCIPLINE_AND_OWNERSHIP ]</span>
              <span className="flex items-center gap-1.5 text-status-success font-semibold text-[11px]">
                <StatusBeacon variant="success" size="sm" pulse />
                ACTIVE_PRACTICE
              </span>
            </div>

            <p className="font-sans text-base leading-relaxed text-zinc-200 sm:text-lg">
              {t('description')}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
              <PillarCard
                icon={<Shield aria-hidden="true" className="size-4" />}
                title={t('pillar1Title')}
                desc={t('pillar1Desc')}
              />
              <PillarCard
                icon={<Target aria-hidden="true" className="size-4" />}
                title={t('pillar2Title')}
                desc={t('pillar2Desc')}
              />
              <PillarCard
                icon={<Users aria-hidden="true" className="size-4" />}
                title={t('pillar3Title')}
                desc={t('pillar3Desc')}
              />
              <PillarCard
                icon={<CheckCircle2 aria-hidden="true" className="size-4" />}
                title={t('pillar4Title')}
                desc={t('pillar4Desc')}
              />
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
