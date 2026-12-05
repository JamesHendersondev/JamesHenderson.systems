'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger } from '@/components/providers/motion-primitives';
import { AnimatedBorder, Button, Input, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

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

export const ContactForm = () => {
  const t = useTranslations('landing.deployment');
  const steps = t.raw('steps') as readonly ProtocolStepProps[];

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
      id="contact-form-section"
      aria-label="Secure Handshake Transmission Bay"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <AnimatedBorder
          duration={5}
          color={submissionError ? '#EF4444' : isSecured ? '#10B981' : '#2E5BFF'}
          className="w-full"
          contentClassName="relative flex flex-col gap-8 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-4 font-mono text-xs sm:flex-row sm:items-center">
            <span className="font-bold text-white uppercase tracking-wider">
              {'//'} HANDSHAKE_TRANSMISSION_BAY
            </span>
            <span className="flex items-center gap-2 text-primary-signal font-semibold">
              <StatusBeacon variant="primary" size="sm" pulse />[ 1-CLICK DISPATCH ]
            </span>
          </div>

          <div className="flex flex-col gap-6">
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
              <label htmlFor="encrypted-payload-input" className="text-text-muted">
                &gt; {t('form.payload')}:
              </label>
              <textarea
                id="encrypted-payload-input"
                rows={4}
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

          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 lg:flex-row lg:items-center">
            {steps.map((stepItem, idx) => (
              <React.Fragment key={stepItem.step}>
                <ProtocolStep
                  step={stepItem.step}
                  title={stepItem.title}
                  description={stepItem.description}
                />
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden font-mono text-xs text-primary-signal lg:inline"
                  >
                    &gt;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </AnimatedBorder>
      </Stagger>
    </section>
  );
};
