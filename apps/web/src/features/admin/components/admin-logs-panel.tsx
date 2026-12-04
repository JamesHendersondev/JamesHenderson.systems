'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

export const AdminLogsPanel = () => {
  const t = useTranslations('admin.logs');

  return (
    <section aria-label="Runtime Problem Details Ingestion" className="flex w-full flex-col gap-6">
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-status-warning font-mono text-xs tracking-wider"
        />

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#ffffff"
            className="w-full"
            contentClassName="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-bold text-white uppercase">{t('incidentTitle')}</span>
              <span className="text-text-dim">[ RFC_9457_INGESTION_STATUS: ZERO_ERRORS ]</span>
            </div>

            <div className="flex flex-col items-center justify-center p-12 text-center text-text-dim">
              <span className="text-status-success font-bold">[ 0_ACTIVE_KERNEL_PANICS ]</span>
              <p className="mt-2 text-xs text-text-muted">
                All edge workers and serverless routes operating with 100% nominal integrity.
              </p>
            </div>
          </AnimatedBorder>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
