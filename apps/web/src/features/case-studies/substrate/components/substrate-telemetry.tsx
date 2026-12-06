'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

export const SubstrateTelemetry = () => {
  const t = useTranslations('substrate.telemetry');

  const gateItems = [t('gateItem1'), t('gateItem2'), t('gateItem3'), t('gateItem4')] as const;

  const boundItems = [
    { label: t('bound1Label'), val: t('bound1Val'), accent: 'text-status-success' },
    { label: t('bound2Label'), val: t('bound2Val'), accent: 'text-status-success' },
    { label: t('bound3Label'), val: t('bound3Val'), accent: 'text-status-success' },
    { label: t('bound4Label'), val: t('bound4Val'), accent: 'text-primary-signal' },
  ] as const;

  return (
    <section
      id="substrate-telemetry"
      aria-label="Substrate Engineering Invariants & Quality Standards"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <StaggerItem variant="rise" className="min-w-0">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
                  {'//'} <BreakableHeading text={t('gateTitle')} />
                </span>
                <span className="flex shrink-0 items-center gap-2.5 text-status-success font-bold text-xs">
                  <StatusBeacon variant="success" size="sm" pulse />
                  {t('gateBadge')}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {gateItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/2 p-3 text-xs"
                  >
                    <span className="min-w-0 text-zinc-300 wrap-anywhere">{item}</span>
                    <span className="shrink-0 font-bold text-status-success">
                      {t('gateStatus')}
                    </span>
                  </div>
                ))}
              </div>

              <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">
                {t('gateFooter')}
              </span>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise" className="min-w-0">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8 font-mono text-xs shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
                  {'//'} <BreakableHeading text={t('boundsTitle')} />
                </span>
                <span className="shrink-0 rounded bg-primary-signal/15 px-2.5 py-1 text-xs font-bold text-primary-signal border border-primary-signal/30">
                  {t('boundsBadge')}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {boundItems.map((bound) => (
                  <div
                    key={bound.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/2 p-3 text-xs"
                  >
                    <span className="min-w-0 text-zinc-300 wrap-anywhere">{bound.label}</span>
                    <span className={`shrink-0 font-bold ${bound.accent}`}>{bound.val}</span>
                  </div>
                ))}
              </div>

              <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">
                {t('boundsFooter')}
              </span>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        <StaggerItem variant="fade">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-2.5 text-primary-signal">
              <StatusBeacon variant="primary" size="sm" pulse />
              <span className="font-semibold text-white uppercase">{t('privacy.title')}</span>
            </div>
            <p className="max-w-2xl font-sans text-xs text-zinc-300 sm:text-right">
              {t('privacy.desc')}
            </p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
