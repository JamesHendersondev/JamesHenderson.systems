// filepath: apps/web/src/features/contact/components/contact-form.tsx
'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger } from '@/components/providers/motion-primitives';
import { AnimatedBorder, Button, Input, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

type ContactField = 'identifier' | 'returnAddress' | 'encryptedPayload';

interface ContactDraft {
  readonly identifier: string;
  readonly returnAddress: string;
  readonly encryptedPayload: string;
}

const getContactFieldErrors = (draft: ContactDraft): Partial<Record<ContactField, string>> => {
  const result = CreateContactRequestSchema.safeParse(draft);
  if (result.success) return {};

  const errors: Partial<Record<ContactField, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      (field === 'identifier' || field === 'returnAddress' || field === 'encryptedPayload') &&
      errors[field] === undefined
    ) {
      errors[field] = issue.message;
    }
  }
  return errors;
};

const getVisibleErrors = (
  touched: Record<ContactField, boolean>,
  fieldErrors: Partial<Record<ContactField, string>>,
): Partial<Record<ContactField, string>> => {
  const visible: Partial<Record<ContactField, string>> = {};
  if (touched.identifier && fieldErrors.identifier) {
    visible.identifier = fieldErrors.identifier;
  }
  if (touched.returnAddress && fieldErrors.returnAddress) {
    visible.returnAddress = fieldErrors.returnAddress;
  }
  if (touched.encryptedPayload && fieldErrors.encryptedPayload) {
    visible.encryptedPayload = fieldErrors.encryptedPayload;
  }
  return visible;
};

const getSubmitButtonLabel = (
  isSecured: boolean,
  isSubmitting: boolean,
  labels: { readonly secured: string; readonly submitting: string; readonly idle: string },
): string => {
  if (isSecured) return labels.secured;
  return isSubmitting ? labels.submitting : labels.idle;
};

interface PayloadTextareaFieldProps {
  readonly value: string;
  readonly disabled: boolean;
  readonly label: string;
  readonly placeholder: string;
  readonly hintText: string;
  readonly error?: string;
  readonly onBlur: () => void;
  readonly onChange: (value: string) => void;
}

const PayloadTextareaField = ({
  value,
  disabled,
  label,
  placeholder,
  hintText,
  error,
  onBlur,
  onChange,
}: PayloadTextareaFieldProps) => {
  const payloadId = React.useId();
  const payloadHintId = `${payloadId}-hint`;
  const payloadErrorId = `${payloadId}-error`;
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-1.5 font-mono text-xs">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={payloadId}
          className={
            hasError
              ? 'font-medium tracking-wider text-status-error'
              : 'font-medium tracking-wider text-text-muted'
          }
        >
          &gt; {label}:
        </label>
        <span className="text-xs text-text-dim">{value.trim().length}/10+</span>
      </div>
      <textarea
        id={payloadId}
        rows={4}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        aria-invalid={hasError}
        aria-describedby={hasError ? payloadErrorId : payloadHintId}
        onBlur={onBlur}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full resize-none rounded-lg border bg-black px-3.5 py-3 text-sm placeholder:text-text-dim transition-colors focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:opacity-40 ${
          hasError
            ? 'border-status-error focus:ring-status-error'
            : 'border-border-default hover:border-text-dim focus:ring-primary-signal'
        }`}
      />
      {error ? (
        <p id={payloadErrorId} role="alert" className="text-xs font-medium text-status-error">
          {error}
        </p>
      ) : (
        <p id={payloadHintId} className="text-xs text-text-dim">
          {hintText}
        </p>
      )}
    </div>
  );
};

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
            href={siteConfig.links.email}
            className="font-mono text-white underline hover:text-primary-signal"
          >
            {siteConfig.emailDisplay}
          </a>{' '}
          /{' '}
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
  const [touched, setTouched] = React.useState<Record<ContactField, boolean>>({
    identifier: false,
    returnAddress: false,
    encryptedPayload: false,
  });
  const [isSecured, setIsSecured] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [submissionError, setSubmissionError] = React.useState<string | null>(null);

  const fieldErrors = React.useMemo(
    () => getContactFieldErrors({ identifier, returnAddress, encryptedPayload }),
    [identifier, returnAddress, encryptedPayload],
  );

  const isFormValid = Object.keys(fieldErrors).length === 0;
  const visibleErrors = getVisibleErrors(touched, fieldErrors);
  const isLocked = isSecured || isSubmitting;

  const markTouched = React.useCallback((field: ContactField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }, []);

  const executeTransmission = React.useCallback(async () => {
    setTouched({ identifier: true, returnAddress: true, encryptedPayload: true });
    if (!isFormValid) return;

    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/v1/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Correlation-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          identifier: identifier.trim(),
          returnAddress: returnAddress.trim(),
          encryptedPayload: encryptedPayload.trim(),
        }),
      });

      if (!response.ok) throw new Error(`HTTP_${response.status}`);
      setIsSecured(true);
    } catch {
      setSubmissionError('TRANSMISSION_REJECTED_OR_TIMEOUT');
    } finally {
      setIsSubmitting(false);
    }
  }, [identifier, returnAddress, encryptedPayload, isFormValid]);

  const borderAccent = submissionError ? '#EF4444' : isSecured ? '#10B981' : '#4D73FF';
  const buttonLabel = getSubmitButtonLabel(isSecured, isSubmitting, {
    secured: t('buttonSecured'),
    submitting: t('buttonSubmitting'),
    idle: t('buttonIdle'),
  });

  return (
    <section
      id="contact-form-section"
      aria-label="Direct Contact Form"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <AnimatedBorder
          duration={5}
          color={borderAccent}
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
              autoComplete="name"
              label={t('identifier')}
              placeholder={t('identifierPlaceholder')}
              value={identifier}
              disabled={isLocked}
              {...(visibleErrors.identifier !== undefined && { error: visibleErrors.identifier })}
              onBlur={() => markTouched('identifier')}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <Input
              type="email"
              autoComplete="email"
              label={t('returnAddress')}
              placeholder={t('returnAddressPlaceholder')}
              value={returnAddress}
              disabled={isLocked}
              {...(visibleErrors.returnAddress !== undefined && {
                error: visibleErrors.returnAddress,
              })}
              onBlur={() => markTouched('returnAddress')}
              onChange={(e) => setReturnAddress(e.target.value)}
            />
            <PayloadTextareaField
              value={encryptedPayload}
              disabled={isLocked}
              label={t('payload')}
              placeholder={t('payloadPlaceholder')}
              hintText={t('payloadHint')}
              {...(visibleErrors.encryptedPayload !== undefined && {
                error: visibleErrors.encryptedPayload,
              })}
              onBlur={() => markTouched('encryptedPayload')}
              onChange={setEncryptedPayload}
            />
          </div>

          <SubmissionStatusBanners submissionError={submissionError} isSecured={isSecured} />

          <div className="flex flex-col gap-2 pt-2">
            <Button
              type="button"
              onClick={executeTransmission}
              disabled={!isFormValid || isLocked}
              isLoading={isSubmitting}
              variant={isSecured ? 'secondary' : 'primary'}
              className="h-14 w-full rounded-xl font-mono text-sm uppercase tracking-wider"
            >
              {buttonLabel}
            </Button>
            {!isFormValid && !isSecured && (
              <p className="text-center font-mono text-xs text-text-muted">{t('buttonHint')}</p>
            )}
          </div>
        </AnimatedBorder>
      </Stagger>
    </section>
  );
};
