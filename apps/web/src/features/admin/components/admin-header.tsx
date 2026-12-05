'use client';

import { useTranslations } from 'next-intl';
import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

export const AdminHeader = () => {
  const t = useTranslations('admin.header');

  return (
    <section
      id="admin-header"
      aria-label="Operator Command Header"
      className="relative flex w-full flex-col gap-6 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
    >
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          titleClassName="text-[clamp(1.1rem,3.5vw,2.25rem)] sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold uppercase leading-tight tracking-tight text-white wrap-anywhere"
          subtitle={t('subtitle')}
          subtitleClassName="text-status-warning font-mono text-[11px] sm:text-xs tracking-wider"
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <StatusBeacon variant="warning" size="sm" pulse />
            <span className="font-bold text-white uppercase">{t('callsign')}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-text-dim text-[11px]">
            <span className="text-status-success font-semibold">{t('status')}</span>
            <span>{'//'}</span>
            <span>{t('nodeLoc')}</span>
          </div>
        </div>
      </Stagger>
    </section>
  );
};
