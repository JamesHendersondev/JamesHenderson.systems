'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { Button, Input, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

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

interface StatusBannersProps {
  readonly submissionError: string | null;
  readonly isSecured: boolean;
  readonly identifier: string;
  readonly encryptedPayload: string;
}

const SubmissionStatusBanners = ({
  submissionError,
  isSecured,
  identifier,
  encryptedPayload,
}: StatusBannersProps) => {
  if (submissionError) {
    return (
      <div
        role="alert"
        className="flex flex-col gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-4 font-mono text-xs text-status-error"
      >
        <div className="flex items-center gap-2 font-bold uppercase">
          <StatusBeacon variant="error" size="sm" pulse />
          <span>[ ERROR: TRANSMISSION_FAILED ]</span>
        </div>
        <p className="font-sans text-zinc-300">
          Direct edge transmission timed out. Secure fallback channel:{' '}
          <a
            href={`mailto:${siteConfig.links.email}?subject=Transmission%20Fallback:%20${encodeURIComponent(identifier)}&body=${encodeURIComponent(encryptedPayload)}`}
            className="font-mono text-white underline hover:text-primary-signal"
          >
            {siteConfig.links.email}
          </a>
        </p>
      </div>
    );
  }

  if (isSecured) {
    return (
      <div
        role="status"
        className="flex flex-col gap-2 rounded-xl border border-status-success/40 bg-status-success/10 p-4 font-mono text-xs text-status-success"
      >
        <div className="flex items-center gap-2 font-bold uppercase">
          <StatusBeacon variant="success" size="sm" pulse />
          <span>[ SECURED ] HANDSHAKE_MUTUAL_CONNECTION_CONFIRMED</span>
        </div>
        <p className="font-sans text-zinc-300">
          Payload encrypted and dispatched to edge ingestion cluster. Transmission verified.
        </p>
      </div>
    );
  }

  return null;
};

export const DeploymentInitiationSection = () => {
  const t = useTranslations('landing.deployment');

  const [identifier, setIdentifier] = React.useState<string>('');
  const [returnAddress, setReturnAddress] = React.useState<string>('');
  const [encryptedPayload, setEncryptedPayload] = React.useState<string>('');
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [isSecured, setIsSecured] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [submissionError, setSubmissionError] = React.useState<string | null>(null);

  const isFormValid = React.useMemo(() => {
    return CreateContactRequestSchema.safeParse({
      identifier,
      returnAddress,
      encryptedPayload,
    }).success;
  }, [identifier, returnAddress, encryptedPayload]);

  const handleValidation = React.useCallback(() => {
    const result = CreateContactRequestSchema.safeParse({
      identifier,
      returnAddress,
      encryptedPayload,
    });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0];
        if (typeof path === 'string') fieldErrors[path] = issue.message;
      }
      setFormErrors(fieldErrors);
      return false;
    }
    setFormErrors({});
    return true;
  }, [identifier, returnAddress, encryptedPayload]);

  const executeTransmission = React.useCallback(async () => {
    if (!handleValidation()) return;
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/v1/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Correlation-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({ identifier, returnAddress, encryptedPayload }),
      });

      if (!response.ok) throw new Error(`HTTP_${response.status}`);
      setIsSecured(true);
    } catch {
      setSubmissionError('TRANSMISSION_REJECTED_OR_TIMEOUT');
    } finally {
      setIsSubmitting(false);
    }
  }, [identifier, returnAddress, encryptedPayload, handleValidation]);

  return (
    <section
      id="deployment-initiation"
      aria-label="Deployment Initiation and Handshake"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title={t('header.title')}
          titleClassName="text-[clamp(1.35rem,6.2vw,4.5rem)] leading-none tracking-tight"
          subtitle={t('header.subtitle')}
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
                    {t('telemetry.header')}
                  </span>
                  <span className="font-bold text-status-success uppercase">
                    {t('telemetry.online')}
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <TelemetryRow label={t('telemetry.commits')} value="1,204" />
                  <TelemetryRow label={t('telemetry.latency')} value="12MS" />
                  <TelemetryRow label={t('telemetry.alignment')} value="100%" />
                  <TelemetryRow label={t('telemetry.status')} value="ONLINE" isSuccess />
                </div>
              </div>

              <SignalOscilloscope />
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div className="flex flex-col gap-5">
                <Input
                  label={t('form.identifier')}
                  placeholder={t('form.identifierPlaceholder')}
                  value={identifier}
                  disabled={isSecured || isSubmitting}
                  error={formErrors.identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
                <Input
                  type="email"
                  label={t('form.returnAddress')}
                  placeholder={t('form.returnAddressPlaceholder')}
                  value={returnAddress}
                  disabled={isSecured || isSubmitting}
                  error={formErrors.returnAddress}
                  onChange={(e) => setReturnAddress(e.target.value)}
                />
                <div className="flex flex-col gap-1.5 font-mono text-xs">
                  <label htmlFor="encrypted-payload-landing" className="text-text-muted">
                    &gt; {t('form.payload')}:
                  </label>
                  <textarea
                    id="encrypted-payload-landing"
                    rows={3}
                    value={encryptedPayload}
                    disabled={isSecured || isSubmitting}
                    placeholder={t('form.payloadPlaceholder')}
                    onChange={(e) => setEncryptedPayload(e.target.value)}
                    className="w-full resize-none rounded-lg border bg-black px-3.5 py-3 text-sm text-text-high transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal disabled:cursor-not-allowed disabled:opacity-40"
                  />
                </div>
              </div>

              <SubmissionStatusBanners
                submissionError={submissionError}
                isSecured={isSecured}
                identifier={identifier}
                encryptedPayload={encryptedPayload}
              />

              <div className="pt-2">
                <Button
                  type="button"
                  onClick={executeTransmission}
                  disabled={!isFormValid || isSecured || isSubmitting}
                  isLoading={isSubmitting}
                  variant={isSecured ? 'secondary' : 'primary'}
                  className="h-14 w-full rounded-xl font-mono text-sm uppercase tracking-wider"
                >
                  {isSecured
                    ? '[ SECURED ] HANDSHAKE_COMPLETED'
                    : isSubmitting
                      ? 'TRANSMITTING_PAYLOAD...'
                      : '[ TRANSMIT_PAYLOAD ]'}
                </Button>
              </div>
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
