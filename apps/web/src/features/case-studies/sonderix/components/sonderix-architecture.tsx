'use client';

import { useTranslations } from 'next-intl';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

const HexagonalPanel = () => {
  const t = useTranslations('sonderix.architecture');
  const layers = t.raw('hexLayers') as readonly string[];

  return (
    <AnimatedBorder
      duration={5}
      color="#2E5BFF"
      className="w-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('hexTitle')}
        </span>
        <span className="text-[10px] font-bold text-primary-signal">{t('hexBadge')}</span>
      </div>
      <div className="flex flex-col gap-2 text-zinc-300">
        {layers.map((layer) => (
          <div key={layer} className="rounded border border-white/5 bg-white/2 px-3 py-2">
            {layer}
          </div>
        ))}
      </div>
      <span className="pt-2 text-[10px] text-zinc-500">{t('hexAdr')}</span>
    </AnimatedBorder>
  );
};

const ObservabilityPanel = () => {
  const t = useTranslations('sonderix.architecture');

  return (
    <AnimatedBorder
      duration={5}
      color="#ffffff"
      className="w-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('obsTitle')}
        </span>
        <span className="text-[10px] text-status-success">{t('obsBadge')}</span>
      </div>
      <pre className="overflow-x-auto rounded border border-white/5 bg-white/2 p-3 text-[10px] leading-relaxed text-zinc-300">
        {`{
  "traceId": "4bf92f3577b34da6a3ce929d",
  "spanId": "00f067aa0ba902b7",
  "req.headers.authorization": "[REDACTED]",
  "req.body.password": "[REDACTED]"
}`}
      </pre>
      <div className="flex flex-col gap-1 pt-2 text-[10px] text-zinc-400">
        <span className="text-primary-signal">{t('obsRedact')}</span>
        <span>{t('obsMetrics')}</span>
      </div>
    </AnimatedBorder>
  );
};

const VerificationPyramidPanel = () => {
  const t = useTranslations('sonderix.architecture');
  const suites = t.raw('qaSuites') as readonly string[];

  return (
    <AnimatedBorder
      duration={5}
      color="#10B981"
      className="w-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-white uppercase">
          {'//'} {t('qaTitle')}
        </span>
        <span className="text-[10px] font-bold text-status-success">{t('qaBadge')}</span>
      </div>
      <div className="flex flex-col gap-2 text-zinc-300">
        {suites.map((suite) => (
          <div key={suite} className="rounded border border-white/5 bg-white/2 px-3 py-2">
            {suite}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 pt-2 text-[10px] text-status-success">
        <StatusBeacon variant="success" size="sm" pulse />
        <span>CI_GATE: ESLINT + KNIP + VITEST PASSING</span>
      </div>
    </AnimatedBorder>
  );
};

export const SonderixArchitectureSection = () => {
  const t = useTranslations('sonderix.architecture');

  return (
    <section
      id="sonderix-architecture"
      aria-label="Sonderix Hexagonal Boundaries and Verification"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="font-mono text-xs text-primary-signal uppercase">[ {t('eyebrow')} ]</span>
        <h2 className="font-clash text-4xl font-bold text-white uppercase sm:text-5xl">
          {t('title')}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
          {t('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <HexagonalPanel />
        <ObservabilityPanel />
        <VerificationPyramidPanel />
      </div>
    </section>
  );
};
