'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const SubstrateTelemetry = () => {
  const t = useTranslations('substrate.telemetry');

  return (
    <section
      id="substrate-telemetry"
      aria-label="Substrate Engineering Invariants & Verified Quality Standards"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader
          title={t('header.title')}
          titleClassName="text-[clamp(1.2rem,5.4vw,2.5rem)] sm:text-6xl wrap-anywhere"
          subtitle={t('header.subtitle')}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Engineering Verification Checklist */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-bold text-white uppercase tracking-wider">
                  {'//'} QUALITY_GATE_VERIFICATION
                </span>
                <span className="flex items-center gap-1.5 text-status-success font-bold text-[10px]">
                  <StatusBeacon variant="success" size="sm" pulse />
                  DETERMINISTIC_PASS
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">TYPESCRIPT 7 STRICT (NO ANY)</span>
                  <span className="font-bold text-status-success">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">BIOME 2 FORMAT &amp; LINT</span>
                  <span className="font-bold text-status-success">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">OXLINT CYCLE DETECTION</span>
                  <span className="font-bold text-status-success">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">SECRETLINT CREDENTIAL SHIELD</span>
                  <span className="font-bold text-status-success">VERIFIED</span>
                </div>
              </div>

              <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-400">
                GATED_VIA: LEFTHOOK PRE-COMMIT + GITHUB ACTIONS CI
              </span>
            </AnimatedBorder>
          </StaggerItem>

          {/* Architectural Design Bounds */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-bold text-white uppercase tracking-wider">
                  {'//'} ARCHITECTURAL_BOUNDS
                </span>
                <span className="rounded bg-primary-signal/15 px-2.5 py-1 text-[10px] font-bold text-primary-signal border border-primary-signal/30">
                  INVARIANTS
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">WCAG 2.2 AA CONTRAST RATIO</span>
                  <span className="font-bold text-status-success">&gt;= 4.5:1</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">ISOLATE MEMORY CAP</span>
                  <span className="font-bold text-status-success">128 MB</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">EDGE INGRESS PROTOCOL</span>
                  <span className="font-bold text-status-success">TLS 1.3</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3 text-xs">
                  <span className="text-zinc-300">DATA RETENTION WINDOW</span>
                  <span className="font-bold text-primary-signal">90 DAYS</span>
                </div>
              </div>

              <span className="border-t border-white/5 pt-3 text-[10px] text-zinc-400">
                {'DEPLOYED_ON: OPENNEXT // CLOUDFLARE WORKERS'}
              </span>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        {/* Data Privacy & Subnet Anonymization Notice */}
        <StaggerItem variant="fade">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-2.5 text-primary-signal">
              <StatusBeacon variant="primary" size="sm" pulse />
              <span className="font-semibold text-white uppercase">{t('privacy.title')}</span>
            </div>
            <p className="max-w-2xl font-sans text-xs text-zinc-300 sm:text-right">
              IP addresses are truncated to /24 subnets before hashing with an environment pepper.
              Contact records are stored in Neon PostgreSQL and purged automatically after 90 days.
            </p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
