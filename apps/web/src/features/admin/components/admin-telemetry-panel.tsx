'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AdminTelemetryPanel = () => {
  const t = useTranslations('admin.telemetry');

  return (
    <section aria-label="Edge Telemetry Readout" className="flex w-full flex-col gap-6">
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-primary-signal font-mono text-xs tracking-wider"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="w-full h-full"
              contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="text-text-dim uppercase">{t('v8HeapLabel')}</span>
              <span className="font-clash text-4xl font-extrabold text-white">18.4MB</span>
              <span className="text-[10px] text-primary-signal">{'[ CAP: 128MB // NOMINAL ]'}</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-text-dim uppercase">{t('dbPoolLabel')}</span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <span className="font-clash text-4xl font-extrabold text-status-success">
                16 / 20
              </span>
              <span className="text-[10px] text-status-success">[ HTTP POOLING: NEON_UP ]</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="w-full h-full"
              contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="text-text-dim uppercase">{t('lcpFieldLabel')}</span>
              <span className="font-clash text-4xl font-extrabold text-white">0.84s</span>
              <span className="text-[10px] text-status-success">[ CRUX RUM: 100/100 ]</span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#F59E0B"
              className="w-full h-full"
              contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-text-dim uppercase">{t('trafficNodesLabel')}</span>
                <StatusBeacon variant="warning" size="sm" />
              </div>
              <span className="font-clash text-4xl font-extrabold text-amber-400">330+</span>
              <span className="text-[10px] text-text-dim">[ ANYCAST EDGE ISOLATES ]</span>
            </AnimatedBorder>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
