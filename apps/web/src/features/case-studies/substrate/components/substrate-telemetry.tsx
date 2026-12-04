'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const SubstrateTelemetry = () => {
  const t = useTranslations('substrate.telemetry');

  return (
    <section
      id="substrate-telemetry"
      aria-label="Substrate Telemetry and Verification Metrics"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader
          title={t('header.title')}
          titleClassName="text-[clamp(1.2rem,5.4vw,2.5rem)] sm:text-6xl wrap-anywhere"
          subtitle={t('header.subtitle')}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Lighthouse Scorecard */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-bold text-white uppercase tracking-wider">
                  {'//'} {t('lighthouse.title')}
                </span>
                <span className="flex items-center gap-1.5 text-status-success font-bold text-[10px]">
                  <StatusBeacon variant="success" size="sm" pulse />
                  PERFECT_SCORE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5">
                  <span className="text-[10px] text-zinc-500 uppercase">PERFORMANCE</span>
                  <span className="font-clash text-2xl font-extrabold text-status-success">
                    100 / 100
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5">
                  <span className="text-[10px] text-zinc-500 uppercase">ACCESSIBILITY</span>
                  <span className="font-clash text-2xl font-extrabold text-status-success">
                    100 / 100
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5">
                  <span className="text-[10px] text-zinc-500 uppercase">BEST PRACTICES</span>
                  <span className="font-clash text-2xl font-extrabold text-status-success">
                    100 / 100
                  </span>
                </div>
                <div className="flex flex-col gap-1 rounded-xl border border-white/5 bg-white/2 p-3.5">
                  <span className="text-[10px] text-zinc-500 uppercase">SEO</span>
                  <span className="font-clash text-2xl font-extrabold text-status-success">
                    100 / 100
                  </span>
                </div>
              </div>

              <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
                AUDITED_VIA: GOOGLE_LIGHTHOUSE_CI_AGENT
              </span>
            </AnimatedBorder>
          </StaggerItem>

          {/* Core Web Vitals Field Metrics */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-bold text-white uppercase tracking-wider">
                  {'//'} {t('vitals.title')}
                </span>
                <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30">
                  CRUX_RUM
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-[11px]">
                  <span className="text-zinc-300">{t('vitals.lcp')}</span>
                  <span className="font-bold text-status-success">0.84s</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-[11px]">
                  <span className="text-zinc-300">{t('vitals.inp')}</span>
                  <span className="font-bold text-status-success">24ms</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-[11px]">
                  <span className="text-zinc-300">{t('vitals.cls')}</span>
                  <span className="font-bold text-status-success">0.000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-[11px]">
                  <span className="text-zinc-300">{t('vitals.ttfb')}</span>
                  <span className="font-bold text-primary-signal">14ms</span>
                </div>
              </div>

              <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
                BEACON_STREAM: /api/vitals (POST STREAMING)
              </span>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        {/* Data Privacy & Anonymization Strip */}
        <StaggerItem variant="fade">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-2.5 text-primary-signal">
              <StatusBeacon variant="primary" size="sm" pulse />
              <span className="font-semibold text-white uppercase">{t('privacy.title')}</span>
            </div>
            <p className="max-w-2xl font-sans text-xs text-zinc-400 sm:text-right">
              {t('privacy.desc')}
            </p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
