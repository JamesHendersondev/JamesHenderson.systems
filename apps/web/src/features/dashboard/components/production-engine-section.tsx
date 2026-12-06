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
      <span className="text-primary-signal uppercase">{t('target')}</span>
    </StaggerItem>
  );
};

interface StepHeaderProps {
  readonly step: string;
  readonly label: string;
}

const StepHeader = ({ step, label }: StepHeaderProps) => (
  <div className="flex w-full items-center justify-between gap-2">
    <span className="min-w-0 font-mono text-xs font-bold tracking-wider text-text-dim uppercase wrap-anywhere">
      [ {step} {'//'} {label} ]
    </span>
    <StatusBeacon variant="primary" size="md" />
  </div>
);

const Step01Terminal = () => {
  const t = useTranslations('landing.productionEngine.step1');

  const logs = [
    { id: 'step-01', line: '01', tag: '[THEME]', text: t('line1'), isSuccess: false },
    { id: 'step-02', line: '02', tag: '[TYPES]', text: t('line2'), isSuccess: false },
    { id: 'step-03', line: '03', tag: '[GATES]', text: t('line3'), isSuccess: true },
  ] as const;

  return (
    <div className="flex w-full min-w-0 flex-col gap-2 rounded-lg border border-border-subtle/40 bg-black/80 p-3.5 font-mono text-xs leading-relaxed sm:p-4">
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
          <span className="min-w-0 wrap-break-word text-text-muted">{log.text}</span>
        </div>
      ))}
    </div>
  );
};

const Step01Card = () => {
  const t = useTranslations('landing.productionEngine.step1');

  return (
    <StaggerItem variant="rise" className="w-full min-w-0 lg:w-[54%]">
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
    className={`flex max-w-full items-center justify-center rounded-lg border px-3 py-2 text-center font-mono text-xs font-semibold uppercase tracking-wider transition-colors wrap-anywhere ${
      active
        ? 'border-primary-signal/70 bg-primary-signal/10 text-primary-signal shadow-[0_0_12px_rgba(77,115,255,0.25)]'
        : 'border-border-subtle/70 bg-black/60 text-text-muted hover:border-primary-signal/40 hover:text-text-high'
    }`}
  >
    [ {label} ]
  </div>
);

const BuildFlowchart = () => (
  <div className="flex w-full min-w-0 flex-col items-center justify-center gap-4 rounded-2xl border border-border-subtle/40 bg-black/60 p-5 lg:w-[46%]">
    <FlowNode label="globals.css (@theme)" active />
    <div className="flex h-5 w-px bg-primary-signal/50" />
    <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex min-w-0 flex-col items-center gap-2">
        <FlowNode label="next build" />
        <div className="h-4 w-px bg-border-subtle" />
        <FlowNode label="app-router-rsc" />
      </div>
      <div className="flex min-w-0 flex-col items-center gap-2">
        <FlowNode label="tailwind-oxide" />
        <div className="h-4 w-px bg-border-subtle" />
        <FlowNode label="opennext-bundle" active />
      </div>
    </div>
    <div className="flex h-5 w-px bg-primary-signal/50" />
    <FlowNode label="cloudflare-workers" active />
  </div>
);

const Step01Stage = () => (
  <div className="flex min-w-0 flex-col items-stretch justify-between gap-6 lg:flex-row">
    <Step01Card />
    <BuildFlowchart />
  </div>
);

const CircuitConnector = () => (
  <div
    aria-hidden="true"
    className="relative my-2 flex h-14 w-full flex-col items-center justify-center select-none"
  >
    <div className="h-full w-px bg-primary-signal/50 shadow-[0_0_8px_rgba(77,115,255,0.4)]" />
    <div className="absolute size-2 rounded-full bg-primary-signal shadow-[0_0_10px_#4D73FF]" />
  </div>
);

const Step02Card = () => {
  const t = useTranslations('landing.productionEngine.step2');

  return (
    <StaggerItem variant="rise" className="w-full min-w-0 max-w-5xl self-center">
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
        <p className="font-sans text-sm leading-relaxed text-zinc-300">{t('desc')}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 font-mono text-xs">
          <div className="rounded-lg border border-white/10 bg-black/80 p-3 text-zinc-300">
            <span className="text-primary-signal font-bold">NEXT.JS 16:</span> {t('card1')}
          </div>
          <div className="rounded-lg border border-white/10 bg-black/80 p-3 text-zinc-300">
            <span className="text-primary-signal font-bold">HONO V4:</span> {t('card2')}
          </div>
          <div className="rounded-lg border border-white/10 bg-black/80 p-3 text-zinc-300">
            <span className="text-primary-signal font-bold">NEON HTTP:</span> {t('card3')}
          </div>
        </div>
      </AnimatedBorder>
    </StaggerItem>
  );
};

const Step03Card = () => {
  const t = useTranslations('landing.productionEngine.step3');

  return (
    <StaggerItem variant="rise" className="w-full min-w-0">
      <AnimatedBorder
        duration={4}
        color="#4D73FF"
        className="w-full"
        contentClassName="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-7 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <StepHeader step={t('step')} label={t('label')} />
        <div className="flex flex-col gap-3">
          <h3 className="font-clash text-2xl font-bold uppercase tracking-wide text-text-high sm:text-3xl">
            {t('title')}
          </h3>
          <p className="max-w-2xl font-sans text-xs leading-relaxed text-text-muted sm:text-sm">
            {t('desc')}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 font-mono text-xs">
          <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/80 p-4">
            <span className="text-text-dim uppercase">{t('bound1Label')}</span>
            <span className="font-bold text-white">{t('bound1Val')}</span>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/80 p-4">
            <span className="text-text-dim uppercase">{t('bound2Label')}</span>
            <span className="font-bold text-status-success">{t('bound2Val')}</span>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-black/80 p-4">
            <span className="text-text-dim uppercase">{t('bound3Label')}</span>
            <span className="font-bold text-primary-signal">{t('bound3Val')}</span>
          </div>
        </div>
      </AnimatedBorder>
    </StaggerItem>
  );
};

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
        <Step03Card />
      </Stagger>
    </section>
  );
};
