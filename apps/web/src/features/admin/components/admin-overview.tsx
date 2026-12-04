'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

export const AdminOverview = () => {
  const t = useTranslations('admin.overview');

  return (
    <section aria-label="System State Readout" className="flex w-full flex-col gap-6">
      <Stagger trigger="view" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#10B981"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.leadsLabel')}</span>
              <StatusBeacon variant="success" size="sm" pulse />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-white">01</span>
            <span className="text-[10px] text-status-success">{t('dbStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#2E5BFF"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.p95Label')}</span>
              <StatusBeacon variant="primary" size="sm" />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-primary-signal">
              18.4MS
            </span>
            <span className="text-[10px] text-primary-signal">{t('edgeStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#ffffff"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.uptimeLabel')}</span>
              <StatusBeacon variant="success" size="sm" />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-white">
              99.99%
            </span>
            <span className="text-[10px] text-status-success">{t('redisStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
