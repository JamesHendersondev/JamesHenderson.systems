'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AxiomMotherboardSection = () => {
  const t = useTranslations('axiom.motherboard');

  return (
    <section
      id="axiom-motherboard"
      aria-label="Axiom System Motherboard Topology"
      className="relative flex w-full flex-col gap-8 sm:gap-10 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <AnimatedBorder
          duration={6}
          color="#2E5BFF"
          className="w-full"
          contentClassName="relative flex flex-col gap-8 sm:gap-10 overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(#2e5bff_1px,transparent_1px)] bg-size-[24px_24px] opacity-15"
          />

          <StaggerItem variant="rise" className="relative z-10 w-full max-w-2xl">
            <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="font-bold text-primary-signal uppercase">{t('ingress.tag')}</span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <h4 className="font-clash text-lg sm:text-2xl font-bold uppercase text-white break-words [overflow-wrap:anywhere]">
                {t('ingress.title')}
              </h4>
              <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('ingress.desc')}</p>
            </div>
          </StaggerItem>

          <div aria-hidden="true" className="relative z-10 flex h-8 items-center pl-8 sm:pl-12">
            <div className="h-full w-px bg-primary-signal/60 shadow-[0_0_8px_#2e5bff]" />
            <div className="size-2 -translate-x-1/2 rounded-full bg-primary-signal" />
          </div>

          <StaggerItem variant="rise" className="relative z-10 w-full max-w-3xl self-center">
            <div className="flex flex-col gap-3 rounded-2xl border border-primary-signal/50 bg-primary-signal/5 p-4 sm:p-8 font-mono text-xs shadow-[0_0_35px_rgba(46,91,255,0.2)]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 border-b border-primary-signal/20 pb-3">
                <span className="font-bold text-primary-signal uppercase">{t('isolate.tag')}</span>
                <span className="text-[10px] text-zinc-400">
                  {'[ MAX_MEMORY: 128MB // ZERO_COLD_START ]'}
                </span>
              </div>
              <h4 className="font-clash text-lg sm:text-3xl font-extrabold uppercase text-white break-words [overflow-wrap:anywhere]">
                {t('isolate.title')}
              </h4>
              <p className="font-sans text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {t('isolate.desc')}
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2 text-[10px] text-zinc-400">
                <span>&gt; V8_ISOLATE_WALL: LOCKED</span>
                <span>&gt; SENDER_CONSTRAINED: DPoP_VERIFIED</span>
                <span>&gt; EXEC_BUDGET: &lt;1.00ms</span>
              </div>
            </div>
          </StaggerItem>

          <div aria-hidden="true" className="relative z-10 flex flex-col items-center">
            <div className="h-8 w-px bg-primary-signal/60" />
            <div className="h-px w-full max-w-3xl bg-primary-signal/60" />
            <div className="flex w-full max-w-3xl justify-between px-8 sm:px-32">
              <div className="h-8 w-px bg-primary-signal/60" />
              <div className="h-8 w-px bg-primary-signal/60" />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <StaggerItem variant="rise">
              <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs shadow-xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-bold text-sky-400 uppercase">{t('redis.tag')}</span>
                  <StatusBeacon variant="primary" size="sm" />
                </div>
                <h4 className="font-clash text-lg sm:text-xl font-bold uppercase text-white break-words [overflow-wrap:anywhere]">
                  {t('redis.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('redis.desc')}</p>
                <div className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
                  {'LATENCY: <1MS // IDEMPOTENT_EVENT_SINK'}
                </div>
              </div>
            </StaggerItem>

            <StaggerItem variant="rise">
              <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs shadow-xl">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-bold text-status-success uppercase">
                    {t('postgres.tag')}
                  </span>
                  <StatusBeacon variant="success" size="sm" pulse />
                </div>
                <h4 className="font-clash text-lg sm:text-xl font-bold uppercase text-white break-words [overflow-wrap:anywhere]">
                  {t('postgres.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-400">
                  {t('postgres.desc')}
                </p>
                <div className="border-t border-white/5 pt-3 text-[10px] text-zinc-500">
                  {'CONSISTENCY: ACID_STRICT // CONNECTION_POOLING'}
                </div>
              </div>
            </StaggerItem>
          </div>

          <div aria-hidden="true" className="relative z-10 flex flex-col items-center">
            <div className="flex w-full max-w-3xl justify-between px-8 sm:px-32">
              <div className="h-8 w-px bg-primary-signal/40" />
              <div className="h-8 w-px bg-primary-signal/40" />
            </div>
            <div className="h-px w-full max-w-3xl bg-primary-signal/40" />
            <div className="h-8 w-px bg-primary-signal/40" />
          </div>

          <StaggerItem variant="rise" className="relative z-10 w-full max-w-2xl self-center">
            <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-6 font-mono text-xs shadow-2xl text-center items-center">
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary-signal uppercase">
                  {t('analytics.tag')}
                </span>
                <StatusBeacon variant="primary" size="sm" />
              </div>
              <h4 className="font-clash text-lg sm:text-2xl font-bold uppercase text-white break-words [overflow-wrap:anywhere]">
                {t('analytics.title')}
              </h4>
              <p className="max-w-md font-sans text-xs leading-relaxed text-zinc-400">
                {t('analytics.desc')}
              </p>
            </div>
          </StaggerItem>
        </AnimatedBorder>
      </Stagger>
    </section>
  );
};
