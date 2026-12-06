'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

const HeaderStatus = () => {
  const t = useTranslations('landing.productionEngine');

  return (
    <StaggerItem
      variant="fade"
      className="flex flex-wrap items-center gap-4 font-mono text-xs font-medium tracking-tight sm:justify-end"
    >
      <span className="text-status-success uppercase">{t('status')}</span>
      <span className="text-primary-signal uppercase">{t('speed')}</span>
    </StaggerItem>
  );
};

interface StepHeaderProps {
  readonly step: string;
  readonly label: string;
}

const StepHeader = ({ step, label }: StepHeaderProps) => (
  <div className="flex w-full items-center justify-between gap-2">
    <span className="font-mono text-[11px] font-bold tracking-wider text-text-dim uppercase sm:text-xs">
      [ {step} {'//'} {label} ]
    </span>
    <StatusBeacon variant="primary" size="md" />
  </div>
);

const Step01Terminal = () => {
  const t = useTranslations('landing.productionEngine.step1');

  const logs = [
    { id: 'log-1024', line: '1024', tag: '[DESIGN_TOKENS]', text: t('reading'), isSuccess: false },
    {
      id: 'log-1025',
      line: '1025',
      tag: '[DESIGN_TOKENS]',
      text: t('compiling'),
      isSuccess: false,
    },
    { id: 'log-1026', line: '1026', tag: '[SUCCESS]', text: t('exported'), isSuccess: true },
  ] as const;

  return (
    <div className="flex w-full flex-col gap-2 rounded-lg border border-border-subtle/40 bg-black/80 p-3.5 font-mono text-xs leading-relaxed sm:p-4">
      {logs.map((log) => (
        <div key={log.id} className="flex flex-wrap items-baseline gap-2">
          <span className="text-text-dim">{log.line}</span>
          <span
            className={
              log.isSuccess
                ? 'font-semibold text-status-success'
                : 'font-semibold text-primary-signal'
            }
          >
            {log.tag}
          </span>
          <span className="text-text-muted">{log.text}</span>
        </div>
      ))}
    </div>
  );
};

const Step01Card = () => {
  const t = useTranslations('landing.productionEngine.step1');

  return (
    <StaggerItem variant="rise" className="w-full lg:w-[54%]">
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <StepHeader step={t('step')} label={t('label')} />
        <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
          {t('title')}
        </h3>
        <Step01Terminal />
      </AnimatedBorder>
    </StaggerItem>
  );
};

interface FlowNodeProps {
  readonly label: string;
  readonly active?: boolean;
}

const FlowNode = ({ label, active = false }: FlowNodeProps) => (
  <div
    className={`flex items-center justify-center rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
      active
        ? 'border-primary-signal/70 bg-primary-signal/10 text-primary-signal shadow-[0_0_12px_rgba(46,91,255,0.25)]'
        : 'border-border-subtle/70 bg-black/60 text-text-dim hover:border-primary-signal/40 hover:text-text-muted'
    }`}
  >
    [ {label} ]
  </div>
);

const BuildFlowchart = () => (
  <div className="flex w-full flex-col items-center justify-center gap-4 rounded-2xl border border-border-subtle/40 bg-black/60 p-5 lg:w-[46%]">
    <FlowNode label="fig-token-resolver" active />
    <div className="flex h-5 w-px bg-primary-signal/50" />
    <div className="grid w-full grid-cols-2 gap-3">
      <div className="flex flex-col items-center gap-2">
        <FlowNode label="parse-variables" />
        <div className="h-4 w-px bg-border-subtle" />
        <FlowNode label="app-router-ssr" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <FlowNode label="build-css-vars" />
        <div className="h-4 w-px bg-border-subtle" />
        <FlowNode label="tailwind-v4-jit" active />
      </div>
    </div>
    <div className="flex h-5 w-px bg-primary-signal/50" />
    <FlowNode label="compile-edge-runtime" active />
  </div>
);

const Step01Stage = () => (
  <div className="flex flex-col items-stretch justify-between gap-6 lg:flex-row">
    <Step01Card />
    <BuildFlowchart />
  </div>
);

const CircuitConnector = () => (
  <div
    aria-hidden="true"
    className="relative my-2 flex h-14 w-full flex-col items-center justify-center select-none"
  >
    <div className="h-full w-px bg-primary-signal/50 shadow-[0_0_8px_rgba(46,91,255,0.4)]" />
    <div className="absolute size-2 rounded-full bg-primary-signal shadow-[0_0_10px_#2E5BFF]" />
    <div className="absolute size-1 rounded-full bg-white animate-ping" />
  </div>
);

const UTILITY_CODE_LINES = [
  { id: 'code-01', line: '01', code: '@utility system-bevel {', tag: 'keyword' },
  { id: 'code-02', line: '02', code: '  background: var(--surface-elevated);', tag: 'prop' },
  { id: 'code-03', line: '03', code: '  box-shadow: inset 0 1px 0', tag: 'prop' },
  { id: 'code-03b', line: '', code: '    rgba(255, 255, 255, 0.15);', tag: 'value' },
  { id: 'code-04', line: '04', code: '}', tag: 'keyword' },
  { id: 'code-06', line: '06', code: '// compiled successfully', tag: 'comment' },
] as const;

const Step02CodeSnippet = () => {
  const t = useTranslations('landing.productionEngine.step2');

  return (
    <div className="flex w-full flex-col gap-1 rounded-lg border border-border-subtle/40 bg-black/80 p-3.5 font-mono text-xs leading-relaxed sm:p-4 lg:w-[48%]">
      {UTILITY_CODE_LINES.map((row) => (
        <div key={row.id} className="flex items-baseline gap-3">
          <span className="w-5 text-right text-text-dim select-none">{row.line}</span>
          <span
            className={
              row.tag === 'keyword'
                ? 'text-primary-signal'
                : row.tag === 'comment'
                  ? 'text-text-dim italic'
                  : 'text-text-muted'
            }
          >
            {row.id === 'code-06' ? t('compiled') : row.code}
          </span>
        </div>
      ))}
    </div>
  );
};

const Step02Wireframe = () => {
  const t = useTranslations('landing.productionEngine.step2');

  return (
    <div className="flex w-full flex-col gap-2 rounded-lg border border-border-subtle/40 bg-black/60 p-4 lg:w-[52%]">
      <div className="flex items-center justify-between border-b border-border-subtle/30 pb-2 font-mono text-[10px] text-text-dim uppercase">
        <span>{t('wireframe')}</span>
        <span className="text-primary-signal">{t('slotSystem')}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 h-14 rounded border border-dashed border-primary-signal/40 bg-primary-signal/5" />
        <div className="col-span-1 h-14 rounded border border-border-subtle bg-black/40" />
        <div className="col-span-1 h-10 rounded border border-border-subtle bg-black/40" />
        <div className="col-span-1 h-10 rounded border border-border-subtle bg-black/40" />
        <div className="col-span-1 h-10 rounded border border-border-subtle bg-black/40" />
      </div>
    </div>
  );
};

const Step02Card = () => {
  const t = useTranslations('landing.productionEngine.step2');

  return (
    <StaggerItem variant="rise" className="w-full max-w-5xl self-center">
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <StepHeader step={t('step')} label={t('label')} />
        <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
          {t('title')}
        </h3>
        <div className="flex flex-col gap-4 lg:flex-row">
          <Step02CodeSnippet />
          <Step02Wireframe />
        </div>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const LatencyChart = () => {
  const t = useTranslations('landing.productionEngine.step3');

  return (
    <div className="flex w-full flex-col gap-3 rounded-xl border border-border-subtle/40 bg-black/80 p-4 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span className="text-primary-signal">{t('chartTitle')}</span>
        <span className="text-status-success">{t('targetThreshold')}</span>
      </div>

      <div className="flex w-full items-stretch gap-3">
        <div className="flex flex-col justify-between text-[10px] text-text-dim select-none pb-5">
          <span>60</span>
          <span>40</span>
          <span className="font-bold text-status-success">20</span>
          <span>00</span>
        </div>

        <div className="relative flex-1">
          <div className="relative h-28 w-full">
            <svg
              aria-hidden="true"
              role="img"
              viewBox="0 0 500 100"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <title>P95 Latency Telemetry Curve</title>
              <defs>
                <linearGradient id="latencyGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2E5BFF" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2E5BFF" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <line
                x1="0"
                y1="20"
                x2="500"
                y2="20"
                stroke="#27272A"
                strokeWidth="0.5"
                strokeDasharray="2 4"
              />
              <line
                x1="0"
                y1="45"
                x2="500"
                y2="45"
                stroke="#27272A"
                strokeWidth="0.5"
                strokeDasharray="2 4"
              />
              <line x1="0" y1="95" x2="500" y2="95" stroke="#27272A" strokeWidth="0.75" />

              <line
                x1="0"
                y1="70"
                x2="500"
                y2="70"
                stroke="#10B981"
                strokeDasharray="4 4"
                strokeWidth="1.5"
              />

              <path
                d="M 0,65 L 35,24 L 75,55 L 110,32 L 150,60 L 190,52 L 230,28 L 270,58 L 310,50 L 350,30 L 390,52 L 430,34 L 465,68 L 500,50 L 500,95 L 0,95 Z"
                fill="url(#latencyGlow)"
              />

              <polyline
                fill="none"
                stroke="#2E5BFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,65 35,24 75,55 110,32 150,60 190,52 230,28 270,58 310,50 350,30 390,52 430,34 465,68 500,50"
              />
            </svg>
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-text-dim">
            <span>14:30</span>
            <span>14:35</span>
            <span>14:40</span>
            <span>14:45</span>
            <span>14:50</span>
            <span>14:55</span>
            <span>15:00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EdgeRadarScope = () => (
  <div className="flex w-full items-center justify-center rounded-2xl border border-border-subtle/40 bg-black/60 p-6 lg:w-[46%]">
    <div className="relative flex aspect-square w-full max-w-64 items-center justify-center font-mono">
      <svg aria-hidden="true" role="img" viewBox="0 0 200 200" className="size-full">
        <title>Edge Ingress Radar Scope</title>
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.4"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth="1"
          opacity="0.3"
        />
        <circle
          cx="100"
          cy="100"
          r="30"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <line
          x1="100"
          y1="10"
          x2="100"
          y2="190"
          stroke="#ffffff"
          strokeWidth="0.75"
          opacity="0.2"
        />
        <line
          x1="10"
          y1="100"
          x2="190"
          y2="100"
          stroke="#ffffff"
          strokeWidth="0.75"
          opacity="0.2"
        />
        <circle cx="100" cy="100" r="4" fill="#2E5BFF" />
      </svg>
      <span className="absolute top-1 text-[9px] text-text-dim">[ ANYCAST: GLOBAL ]</span>
      <span className="absolute bottom-1 text-[9px] font-bold text-status-success">
        [ ADDR_NODE_LHR ]
      </span>
      <span className="absolute left-1 text-[9px] text-text-dim">[ V8_ISOLATE ]</span>
      <span className="absolute right-1 text-[9px] text-text-dim">[ TLS_1.3 ]</span>
    </div>
  </div>
);

const Step03Card = () => {
  const t = useTranslations('landing.productionEngine.step3');

  return (
    <StaggerItem variant="rise" className="w-full lg:w-[54%]">
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <StepHeader step={t('step')} label={t('label')} />
        <div className="flex flex-col gap-3">
          <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
            {t('title')}
          </h3>
          <p className="max-w-xl font-sans text-xs leading-relaxed text-text-muted sm:text-sm">
            {t('description')}
          </p>
        </div>
        <LatencyChart />
      </AnimatedBorder>
    </StaggerItem>
  );
};

const Step03Stage = () => (
  <div className="flex flex-col items-stretch justify-between gap-6 lg:flex-row">
    <Step03Card />
    <EdgeRadarScope />
  </div>
);

export const ProductionEngineSection = () => {
  const t = useTranslations('landing.productionEngine.header');

  return (
    <section
      id="production-engine"
      aria-label="Design to Edge Production Pipeline"
      className="relative flex w-full flex-col gap-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-6">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} status={<HeaderStatus />} />
        <Step01Stage />
        <CircuitConnector />
        <Step02Card />
        <CircuitConnector />
        <Step03Stage />
      </Stagger>
    </section>
  );
};
