'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

export const AboutRecoveryProtocol = () => {
  const t = useTranslations('about.recovery');

  return (
    <section
      id="about-recovery"
      aria-label="Recovery Protocol and Stutter Bypass Diagnostic Terminal"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
        <StaggerItem variant="rise">
          <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-6 font-mono text-xs leading-relaxed">
            <div className="flex items-center gap-2 text-status-success font-bold pb-2 border-b border-white/5">
              <StatusBeacon variant="success" size="sm" pulse />
              <span>{t('header.subtitle')}</span>
            </div>
            <span className="text-zinc-500">{t('log1')}</span>
            <span className="text-zinc-500">{t('log2')}</span>
            <span className="text-zinc-500">{t('log3')}</span>
            <span className="text-zinc-500">{t('log4')}</span>
            <span className="text-zinc-500">{t('log5')}</span>
            <span className="text-zinc-400">{t('log6')}</span>
            <span className="text-status-success font-semibold pt-1">{t('log7')}</span>
          </div>
        </StaggerItem>

        <StaggerItem variant="fade">
          <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
