'use client';

import { HoldButton } from '@acme/ui';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui/section-header';
import { useContent } from '@/content';

interface TelemetryRowProps {
  readonly label: string;
  readonly value: string;
  readonly isSuccess?: boolean;
}

const TelemetryRow = ({ label, value, isSuccess = false }: TelemetryRowProps) => (
  <div className="flex items-center justify-between gap-2 font-mono text-xs">
    <span className="truncate text-text-muted">{label}</span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-700" />
    <span
      className={
        isSuccess ? 'shrink-0 font-bold text-status-success' : 'shrink-0 font-medium text-text-high'
      }
    >
      [ {value} ]
    </span>
  </div>
);

const SignalOscilloscope = () => (
  <div className="relative flex h-28 w-full flex-col justify-between rounded-xl border border-white/5 bg-white/2 p-3 font-mono">
    <div className="flex items-center justify-between text-[10px] text-text-dim">
      <span>FREQ: 142.8MHZ</span>
      <span className="text-primary-signal">CARRIER_SIGNAL: LOCKED</span>
    </div>
    <div className="relative flex h-14 w-full items-center justify-center overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 60"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0 30 Q50 5 100 30 T200 30 T300 30 T400 30"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <circle cx="200" cy="30" r="4" fill="#2E5BFF" className="animate-ping" />
        <circle cx="200" cy="30" r="3" fill="#FFFFFF" />
      </svg>
    </div>
    <div className="flex justify-between text-[9px] text-text-dim">
      <span>GAIN: +12DB</span>
      <span>SAMPLING: 96KHZ</span>
    </div>
  </div>
);

interface TerminalInputProps {
  readonly label: string;
  readonly placeholder: string;
  readonly isTextarea?: boolean;
}

const TerminalInput = ({ label, placeholder, isTextarea = false }: TerminalInputProps) => {
  const inputId = React.useId();

  return (
    <div className="flex flex-col gap-2 font-mono text-xs">
      <label htmlFor={inputId} className="text-text-muted">
        &gt; {label}:
      </label>
      {isTextarea ? (
        <textarea
          id={inputId}
          rows={3}
          placeholder={placeholder}
          className="w-full resize-none rounded-lg border bg-white/2 p-3 text-sm text-text-high transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal"
        />
      ) : (
        <input
          id={inputId}
          type="text"
          placeholder={placeholder}
          className="h-11 w-full rounded-lg border border-white/10 bg-white/2 px-3.5 text-sm placeholder:text-text-dim transition-colors focus:outline-none focus:ring-1 focus:ring-primary-signal"
        />
      )}
    </div>
  );
};

interface ProtocolStepProps {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

const ProtocolStep = ({ step, title, description }: ProtocolStepProps) => (
  <div className="relative flex flex-1 flex-col gap-1 rounded-xl border border-white/5 bg-white/1 p-4 font-mono">
    <span className="text-[10px] font-bold text-primary-signal uppercase">{step}</span>
    <span className="text-xs font-bold text-text-high uppercase">{title}</span>
    <span className="font-sans text-[11px] leading-tight text-text-muted">{description}</span>
  </div>
);

export const DeploymentInitiationSection = () => {
  const [isSecured, setIsSecured] = React.useState<boolean>(false);
  const content = useContent();

  return (
    <section
      id="deployment-initiation"
      aria-label="Deployment Initiation and Handshake"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title={content.deployment.header.title}
          titleClassName="text-[clamp(1.35rem,6.2vw,4.5rem)] leading-none tracking-tight"
          subtitle={content.deployment.header.subtitle}
          subtitleClassName="text-text-dim font-mono"
        />

        <StaggerItem
          variant="rise"
          className="rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-primary-signal uppercase">
                    {content.deployment.telemetry.header}
                  </span>
                  <span className="font-bold text-status-success uppercase">
                    {content.deployment.telemetry.online}
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <TelemetryRow label={content.deployment.telemetry.commits} value="1,204" />
                  <TelemetryRow label={content.deployment.telemetry.latency} value="12MS" />
                  <TelemetryRow label={content.deployment.telemetry.alignment} value="100%" />
                  <TelemetryRow
                    label={content.deployment.telemetry.status}
                    value="ONLINE"
                    isSuccess
                  />
                </div>
              </div>

              <SignalOscilloscope />
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div className="flex flex-col gap-5">
                <TerminalInput
                  label={content.deployment.form.identifier}
                  placeholder={content.deployment.form.identifierPlaceholder}
                />
                <TerminalInput
                  label={content.deployment.form.returnAddress}
                  placeholder={content.deployment.form.returnAddressPlaceholder}
                />
                <TerminalInput
                  label={content.deployment.form.payload}
                  placeholder={content.deployment.form.payloadPlaceholder}
                  isTextarea
                />
              </div>

              <div className="pt-2">
                <HoldButton
                  onComplete={() => setIsSecured(true)}
                  holdDurationMs={1500}
                  primaryLabel={
                    isSecured
                      ? content.deployment.form.buttonSecured
                      : content.deployment.form.button
                  }
                  subLabel={
                    isSecured
                      ? content.deployment.form.buttonSecuredSub
                      : content.deployment.form.buttonSub
                  }
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
            {content.deployment.steps.map((stepItem, idx) => (
              <React.Fragment key={stepItem.step}>
                <ProtocolStep
                  step={stepItem.step}
                  title={stepItem.title}
                  description={stepItem.description}
                />
                {idx < content.deployment.steps.length - 1 && (
                  <span className="hidden font-mono text-xs text-primary-signal lg:inline">
                    &gt;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
