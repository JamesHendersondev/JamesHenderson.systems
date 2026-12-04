'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

interface QualityLayer {
  readonly id: string;
  readonly name: string;
  readonly engine: string;
  readonly desc: string;
}

export const SubstrateQualityGate = () => {
  const t = useTranslations('substrate.qualityGate');
  const layers = t.raw('layers') as readonly QualityLayer[];

  return (
    <section
      id="substrate-quality-gate"
      aria-label="Automated 7-Layer Verification Shield"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-4">
          <SectionHeader
            title={t('header.title')}
            titleClassName="text-[clamp(1.2rem,5.4vw,2.5rem)] sm:text-6xl wrap-anywhere"
            subtitle={t('header.subtitle')}
            className="pb-0 sm:pb-0"
          />
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="rounded bg-status-success/15 px-3 py-1 font-bold text-status-success border border-status-success/40">
              {t('badge')}
            </span>
            <span className="text-primary-signal font-semibold">{t('timeMetric')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {layers.map((layer, index) => (
            <StaggerItem
              key={layer.id}
              variant="rise"
              className={index === 6 ? 'sm:col-span-2 lg:col-span-3 xl:col-span-4' : ''}
            >
              <m.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="h-full"
              >
                <AnimatedBorder
                  duration={4}
                  color={index % 2 === 0 ? '#2E5BFF' : '#ffffff'}
                  className="w-full h-full"
                  contentClassName="flex h-full flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-primary-signal font-bold">LAYER_{layer.id}</span>
                    <span className="text-[10px] text-zinc-400 font-semibold">{layer.engine}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-clash text-base font-bold uppercase text-white wrap-anywhere">
                      {layer.name}
                    </h4>
                    <p className="font-sans text-xs leading-relaxed text-zinc-400">{layer.desc}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-status-success font-semibold">
                    <span>STATUS: PASSING</span>
                    <StatusBeacon variant="success" size="sm" pulse />
                  </div>
                </AnimatedBorder>
              </m.div>
            </StaggerItem>
          ))}
        </div>
      </Stagger>
    </section>
  );
};
