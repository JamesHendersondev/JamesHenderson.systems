'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, StatusBeacon } from '@/components/ui';

const HexagonalPanel = () => {
  const t = useTranslations('sonderix.architecture');
  const layers = t.raw('hexLayers') as readonly string[];

  return (
    <StaggerItem variant="rise" className="min-w-0 flex-1">
      <AnimatedBorder
        duration={5}
        color="#4D73FF"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black p-5 sm:p-7 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
            {'//'} <BreakableHeading text={t('hexTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-primary-signal/40 bg-primary-signal/15 px-2.5 py-1 text-xs font-bold text-primary-signal">
            {t('hexBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-2.5 text-zinc-300">
          {layers.map((layer) => (
            <m.div
              key={layer}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15, ease: MOTION_EASE }}
              className="rounded-xl border border-white/5 bg-white/2 p-3 text-xs leading-relaxed transition-colors hover:border-primary-signal/40"
            >
              {layer}
            </m.div>
          ))}
        </div>

        <span className="border-t border-white/5 pt-3 text-xs text-zinc-400">{t('hexAdr')}</span>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const ObservabilityPanel = () => {
  const t = useTranslations('sonderix.architecture');

  return (
    <StaggerItem variant="rise" className="min-w-0 flex-1">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black p-5 sm:p-7 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
            {'//'} <BreakableHeading text={t('obsTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-status-success/40 bg-status-success/15 px-2.5 py-1 text-xs font-bold text-status-success">
            {t('obsBadge')}
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/5 bg-white/2 p-3 text-xs leading-relaxed text-zinc-300">
          <pre className="font-mono whitespace-pre-wrap break-all">
            {`{
  "traceId": "4bf92f3577b34da6",
  "spanId": "00f067aa0ba902b7",
  "auth": "[REDACTED]",
  "password": "[REDACTED]"
}`}
          </pre>
        </div>

        <div className="flex flex-col gap-1 border-t border-white/5 pt-3 text-xs text-zinc-400">
          <span className="font-semibold text-primary-signal">{t('obsRedact')}</span>
          <span className="wrap-anywhere">{t('obsMetrics')}</span>
        </div>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const VerificationPyramidPanel = () => {
  const t = useTranslations('sonderix.architecture');
  const suites = t.raw('qaSuites') as readonly string[];

  return (
    <StaggerItem variant="rise" className="min-w-0 flex-1">
      <AnimatedBorder
        duration={5}
        color="#10B981"
        className="w-full h-full"
        contentClassName="flex h-full flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black p-5 sm:p-7 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider wrap-anywhere">
            {'//'} <BreakableHeading text={t('qaTitle')} />
          </span>
          <span className="max-w-full rounded-md border border-status-success/40 bg-status-success/15 px-2.5 py-1 text-xs font-bold text-status-success">
            {t('qaBadge')}
          </span>
        </div>

        <div className="flex flex-col gap-2.5 text-zinc-300">
          {suites.map((suite) => (
            <m.div
              key={suite}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15, ease: MOTION_EASE }}
              className="rounded-xl border border-white/5 bg-white/2 p-3 text-xs leading-relaxed transition-colors hover:border-status-success/40"
            >
              {suite}
            </m.div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 border-t border-white/5 pt-3 text-xs text-status-success">
          <StatusBeacon variant="success" size="sm" pulse />
          <span className="font-semibold uppercase tracking-wider">{t('qaFooter')}</span>
        </div>
      </AnimatedBorder>
    </StaggerItem>
  );
};

export const SonderixArchitectureSection = () => {
  const t = useTranslations('sonderix.architecture');

  return (
    <section
      id="sonderix-architecture"
      aria-label="Sonderix Hexagonal Boundaries and Verification"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-5 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <StaggerItem variant="slide" className="flex max-w-2xl flex-col gap-4">
          <span className="font-mono text-xs font-semibold text-primary-signal uppercase tracking-widest">
            [ {t('eyebrow')} ]
          </span>
          <h2 className="font-clash text-3xl font-bold text-white uppercase sm:text-5xl">
            {t('title')}
          </h2>
          <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <HexagonalPanel />
          <ObservabilityPanel />
          <VerificationPyramidPanel />
        </div>
      </Stagger>
    </section>
  );
};
