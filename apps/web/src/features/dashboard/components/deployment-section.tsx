'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { ArrowUpRight, Clock, Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading, Button, Input, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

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

interface DeploymentPayloadFieldProps {
  readonly value: string;
  readonly disabled: boolean;
  readonly label: string;
  readonly placeholder: string;
  readonly hintText: string;
  readonly error?: string;
  readonly onBlur: () => void;
  readonly onChange: (value: string) => void;
}

const DeploymentPayloadField = ({
  value,
  disabled,
  label,
  placeholder,
  hintText,
  error,
  onBlur,
  onChange,
}: DeploymentPayloadFieldProps) => {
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
        rows={3}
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
  const t = useTranslations('landing.deployment');

  if (submissionError) {
    return (
      <div
        role="alert"
        className="flex flex-col gap-2 rounded-xl border border-status-error/40 bg-status-error/10 p-4 font-mono text-xs text-status-error"
      >
        <div className="flex items-center gap-2.5 font-bold uppercase">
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
        <div className="flex items-center gap-2.5 font-bold uppercase">
          <StatusBeacon variant="success" size="sm" pulse />
          <span>{t('successTitle')}</span>
        </div>
        <p className="font-sans text-zinc-300">{t('successDesc')}</p>
      </div>
    );
  }

  return null;
};

const DirectChannelPanel = () => {
  const t = useTranslations('landing.deployment');

  return (
    <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-white/10 pb-8 font-mono text-xs lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
          <span className="min-w-0 font-bold text-white uppercase wrap-anywhere">
            <BreakableHeading text={t('channelTitle')} />
          </span>
          <span className="flex shrink-0 items-center gap-2.5 text-status-success font-semibold">
            <StatusBeacon variant="success" size="sm" pulse />
            {t('statusOnline')}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex items-center gap-2 text-text-muted">
              <Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary-signal" />
              <span>EMAIL</span>
            </span>
            <span
              aria-hidden="true"
              className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
            />
            <a
              href={siteConfig.links.email}
              className="min-w-0 text-primary-signal hover:underline wrap-anywhere"
            >
              {siteConfig.emailDisplay}
            </a>
          </div>

          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex items-center gap-2 text-text-muted">
              <Globe aria-hidden="true" className="size-3.5 shrink-0 text-primary-signal" />
              <span>LINKEDIN</span>
            </span>
            <span
              aria-hidden="true"
              className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
            />
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1 text-primary-signal hover:underline wrap-anywhere"
            >
              <span>in/jameshendersondev</span>
              <ArrowUpRight aria-hidden="true" className="size-3 shrink-0" />
            </a>
          </div>

          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex items-center gap-2 text-text-muted">
              <Clock aria-hidden="true" className="size-3.5 shrink-0 text-zinc-400" />
              <span>{t('slaLabel')}</span>
            </span>
            <span
              aria-hidden="true"
              className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
            />
            <span className="text-text-high">{t('slaValue')}</span>
          </div>

          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex items-center gap-2 text-text-muted">
              <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-zinc-400" />
              <span>{t('tzLabel')}</span>
            </span>
            <span
              aria-hidden="true"
              className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
            />
            <span className="text-text-high">{siteConfig.timezoneLabel}</span>
          </div>

          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex items-center gap-2 text-text-muted">
              <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-status-success" />
              <span>{t('retentionLabel')}</span>
            </span>
            <span
              aria-hidden="true"
              className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
            />
            <Link href="/privacy" className="font-bold text-status-success hover:underline">
              {t('retentionValue')} ↗
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/2 p-4 text-xs leading-relaxed text-zinc-300">
        {t('privacyNotice')}
      </div>
    </div>
  );
};

export const DeploymentInitiationSection = () => {
  const t = useTranslations('landing.deployment');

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

  const buttonLabel = getSubmitButtonLabel(isSecured, isSubmitting, {
    secured: t('form.buttonSecured'),
    submitting: t('form.buttonSubmitting'),
    idle: t('form.buttonIdle'),
  });

  return (
    <section
      id="deployment-initiation"
      aria-label="Direct Engineering Contact Bay"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title={t('header.title')}
          titleClassName="text-[clamp(1.25rem,5.2vw,4.25rem)] leading-tight tracking-tight"
          subtitle={t('header.subtitle')}
          subtitleClassName="text-text-dim font-mono"
        />

        <StaggerItem
          variant="rise"
          className="rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-5">
              <DirectChannelPanel />
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-7">
              <div className="flex flex-col gap-5">
                <Input
                  autoComplete="name"
                  label={t('form.identifier')}
                  placeholder={t('form.identifierPlaceholder')}
                  value={identifier}
                  disabled={isLocked}
                  {...(visibleErrors.identifier !== undefined && {
                    error: visibleErrors.identifier,
                  })}
                  onBlur={() => markTouched('identifier')}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
                <Input
                  type="email"
                  autoComplete="email"
                  label={t('form.returnAddress')}
                  placeholder={t('form.returnAddressPlaceholder')}
                  value={returnAddress}
                  disabled={isLocked}
                  {...(visibleErrors.returnAddress !== undefined && {
                    error: visibleErrors.returnAddress,
                  })}
                  onBlur={() => markTouched('returnAddress')}
                  onChange={(e) => setReturnAddress(e.target.value)}
                />
                <DeploymentPayloadField
                  value={encryptedPayload}
                  disabled={isLocked}
                  label={t('form.payload')}
                  placeholder={t('form.payloadPlaceholder')}
                  hintText={t('form.payloadHint')}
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
                  <p className="text-center font-mono text-xs text-text-muted">
                    {t('form.buttonHint')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
