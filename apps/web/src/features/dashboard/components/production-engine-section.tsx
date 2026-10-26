'use client';

import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui/animated-border';

const HeaderStatus = () => (
  <StaggerItem
    variant="fade"
    className="flex flex-wrap items-center gap-4 font-mono text-xs font-medium tracking-tight sm:justify-end"
  >
    <span className="text-status-success uppercase">[ PIPELINE_STATUS: ACTIVE ]</span>
    <span className="text-primary-signal uppercase">[ SPEED: 8.00ms ]</span>
  </StaggerItem>
);

const HeaderTitle = () => (
  <div className="flex flex-col gap-1">
    <StaggerItem variant="slide">
      <h2 className="font-clash text-4xl font-bold uppercase leading-none text-text-high sm:text-6xl xl:text-7xl">
        THE PRODUCTION ENGINE
      </h2>
    </StaggerItem>
    <StaggerItem variant="fade">
      <span className="font-mono text-sm font-medium tracking-tight text-primary-signal uppercase">
        DESIGN-TO-EDGE
      </span>
    </StaggerItem>
  </div>
);

const ProductionEngineHeader = () => (
  <header className="z-10 flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-end">
    <HeaderTitle />
    <HeaderStatus />
  </header>
);

interface StepHeaderProps {
  readonly step: string;
  readonly label: string;
}

const StepHeader = ({ step, label }: StepHeaderProps) => (
  <div className="flex w-full items-center justify-between gap-2">
    <span className="font-mono text-[11px] font-bold tracking-wider text-text-dim uppercase sm:text-xs">
      [ {step} {'//'} {label} ]
    </span>
    <div aria-hidden="true" className="relative flex size-3 items-center justify-center">
      <span className="absolute size-3 rounded-full bg-primary-signal/50 blur-[2px]" />
      <span className="relative size-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff]" />
    </div>
  </div>
);

const TOKEN_LOGS = [
  {
    id: 'log-1024',
    line: '1024',
    tag: '[FIGMA_TOKENS]',
    text: 'Reading design-tokens.json...',
    isSuccess: false,
  },
  {
    id: 'log-1025',
    line: '1025',
    tag: '[FIGMA_TOKENS]',
    text: 'Compiling variables to CSS...',
    isSuccess: false,
  },
  {
    id: 'log-1026',
    line: '1026',
    tag: '[SUCCESS]',
    text: 'Exported 48 semantic color keys to variables.css',
    isSuccess: true,
  },
] as const;

const Step01Terminal = () => (
  <div className="flex w-full flex-col gap-2 rounded-lg border border-border-subtle/40 bg-black/80 p-3.5 font-mono text-xs leading-relaxed sm:p-4">
    {TOKEN_LOGS.map((log) => (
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

const Step01Card = () => (
  <StaggerItem variant="rise" className="w-full lg:w-[54%]">
    <AnimatedBorder
      duration={4}
      color="#ffffff"
      className="w-full"
      contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
    >
      <StepHeader step="STEP_01" label="COMPILE_DESIGN_VARIABLES" />
      <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
        COMPILING TOKENS TO VARIABLES
      </h3>
      <Step01Terminal />
    </AnimatedBorder>
  </StaggerItem>
);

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

const CircuitConnector = ({ align = 'left' }: { readonly align?: 'left' | 'right' }) => (
  <div
    aria-hidden="true"
    className={`relative flex h-14 w-full items-center px-4 sm:px-12 lg:px-24 ${
      align === 'right' ? 'justify-end' : 'justify-start'
    }`}
  >
    <div className="relative flex items-center">
      <div className="h-px w-20 bg-primary-signal/50 shadow-[0_0_8px_rgba(46,91,255,0.4)] sm:w-36" />
      <div className="size-2 rounded-full bg-primary-signal shadow-[0_0_8px_#2E5BFF]" />
      <div className="h-10 w-px bg-primary-signal/30" />
      <div className="size-1.5 rounded-full bg-status-success shadow-[0_0_6px_#10B981]" />
    </div>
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

const Step02CodeSnippet = () => (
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
          {row.code}
        </span>
      </div>
    ))}
  </div>
);

const Step02Wireframe = () => (
  <div className="flex w-full flex-col gap-2 rounded-lg border border-border-subtle/40 bg-black/60 p-4 lg:w-[52%]">
    <div className="flex items-center justify-between border-b border-border-subtle/30 pb-2 font-mono text-[10px] text-text-dim uppercase">
      <span>[ WIREFRAME_LAYOUT ]</span>
      <span className="text-primary-signal">SLOT_SYSTEM: ACTIVE</span>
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

const Step02Card = () => (
  <StaggerItem variant="rise" className="w-full max-w-5xl self-center">
    <AnimatedBorder
      duration={4}
      color="#ffffff"
      className="w-full"
      contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
    >
      <StepHeader step="STEP_02" label="SYSTEM_BUILD_OPTIMIZATION" />
      <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
        HYBRID RENDER PIPELINE
      </h3>
      <div className="flex flex-col gap-4 lg:flex-row">
        <Step02CodeSnippet />
        <Step02Wireframe />
      </div>
    </AnimatedBorder>
  </StaggerItem>
);

const LatencyChart = () => (
  <div className="flex w-full flex-col gap-3 rounded-xl border border-border-subtle/40 bg-black/80 p-4 font-mono">
    <div className="flex items-center justify-between text-xs font-bold text-primary-signal">
      <span>API_LATENCY (P95)</span>
      <span className="text-status-success">[ TARGET_THRESHOLD: 20ms ]</span>
    </div>
    <div className="relative h-28 w-full">
      <svg
        aria-hidden="true"
        role="img"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <title>P95 Latency Telemetry Curve</title>
        <line
          x1="0"
          y1="66"
          x2="400"
          y2="66"
          stroke="#10B981"
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />
        <path
          d="M 0,70 Q 30,20 60,65 T 120,40 T 180,55 T 240,30 T 300,60 T 360,75 T 400,60"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth="2.5"
        />
      </svg>
    </div>
    <div className="flex justify-between text-[10px] text-text-dim">
      <span>14:30</span>
      <span>14:40</span>
      <span>14:50</span>
      <span>15:00</span>
    </div>
  </div>
);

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
      <span className="absolute top-1 text-[9px] text-text-dim">[ RANGE: 5200KM ]</span>
      <span className="absolute bottom-1 text-[9px] font-bold text-status-success">
        [ ADDR_NODE_LHR ]
      </span>
      <span className="absolute left-1 text-[9px] text-text-dim">[ LAT: 51.50 ]</span>
      <span className="absolute right-1 text-[9px] text-text-dim">[ LON: 0.12 ]</span>
    </div>
  </div>
);

const Step03Card = () => (
  <StaggerItem variant="rise" className="w-full lg:w-[54%]">
    <AnimatedBorder
      duration={4}
      color="#ffffff"
      className="w-full"
      contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
    >
      <StepHeader step="STEP_03" label="GLOBAL_EDGE_RESOLUTION" />
      <div className="flex flex-col gap-3">
        <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
          ZERO-LATENCY GLOBAL EDGE
        </h3>
        <p className="max-w-xl font-sans text-xs leading-relaxed text-text-muted sm:text-sm">
          Bundling UI layouts and database models into Cloudflare Edge Worker handlers. Real-time
          logging through ClickHouse database telemetry.
        </p>
      </div>
      <LatencyChart />
    </AnimatedBorder>
  </StaggerItem>
);

const Step03Stage = () => (
  <div className="flex flex-col items-stretch justify-between gap-6 lg:flex-row">
    <Step03Card />
    <EdgeRadarScope />
  </div>
);

export const ProductionEngineSection = () => (
  <section
    id="production-engine"
    aria-label="Design to Edge Production Pipeline"
    className="relative flex w-full flex-col gap-10"
  >
    <Stagger trigger="view" className="flex flex-col gap-8">
      <ProductionEngineHeader />
      <Step01Stage />
      <CircuitConnector align="left" />
      <Step02Card />
      <CircuitConnector align="right" />
      <Step03Stage />
    </Stagger>
  </section>
);
