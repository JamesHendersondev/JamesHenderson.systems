'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger } from '@/components/providers/motion-primitives';
import { AnimatedBorder, Button, Input, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

interface StatusBannersProps {
  readonly submissionError: string | null;
  readonly isSecured: boolean;
}

const SubmissionStatusBanners = ({ submissionError, isSecured }: StatusBannersProps) => {
  const t = useTranslations('contact.form');

  if (submissionError) {
    return (
      <div
        role="alert"
        className="flex flex-col gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-4 font-mono text-xs text-status-error"
      >
        <div className="flex items-center gap-2 font-bold uppercase">
          <StatusBeacon variant="error" size="sm" pulse />
          <span>{t('errorTitle')}</span>
        </div>
        <p className="font-sans text-zinc-300">
          {t('errorFallback')}{' '}
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-white underline hover:text-primary-signal"
          >
            LinkedIn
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
          <span>{t('successTitle')}</span>
        </div>
        <p className="font-sans text-zinc-300">{t('successDesc')}</p>
      </div>
    );
  }

  return null;
};

export const ContactForm = () => {
  const t = useTranslations('contact.form');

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
      aria-label="Direct Contact Form"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <AnimatedBorder
          duration={5}
          color={submissionError ? '#EF4444' : isSecured ? '#10B981' : '#4D73FF'}
          className="w-full"
          contentClassName="relative flex flex-col gap-8 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/10 pb-4 font-mono text-xs sm:flex-row sm:items-center">
            <span className="font-bold text-white uppercase tracking-wider">
              {'//'} {t('title')}
            </span>
            <span className="flex items-center gap-2 text-primary-signal font-semibold">
              <StatusBeacon variant="primary" size="sm" pulse />
              {t('badge')}
            </span>
          </div>

          <div className="flex flex-col gap-6">
            <Input
              label={t('identifier')}
              placeholder={t('identifierPlaceholder')}
              value={identifier}
              disabled={isSecured || isSubmitting}
              error={formErrors.identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <Input
              type="email"
              label={t('returnAddress')}
              placeholder={t('returnAddressPlaceholder')}
              value={returnAddress}
              disabled={isSecured || isSubmitting}
              error={formErrors.returnAddress}
              onChange={(e) => setReturnAddress(e.target.value)}
            />
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              <label htmlFor="encrypted-payload-input" className="text-text-muted">
                &gt; {t('payload')}:
              </label>
              <textarea
                id="encrypted-payload-input"
                rows={4}
                value={encryptedPayload}
                disabled={isSecured || isSubmitting}
                placeholder={t('payloadPlaceholder')}
                onChange={(e) => setEncryptedPayload(e.target.value)}
                className="w-full resize-none rounded-lg border bg-black px-3.5 py-3 text-sm text-text-high transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal disabled:cursor-not-allowed disabled:opacity-40"
              />
            </div>
          </div>

          <SubmissionStatusBanners submissionError={submissionError} isSecured={isSecured} />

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
                ? t('buttonSecured')
                : isSubmitting
                  ? t('buttonSubmitting')
                  : t('buttonIdle')}
            </Button>
          </div>
        </AnimatedBorder>
      </Stagger>
    </section>
  );
};
