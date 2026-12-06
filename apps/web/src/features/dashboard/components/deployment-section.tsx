'use client';

import { CreateContactRequestSchema } from '@acme/contracts';
import { ArrowUpRight, Clock, Globe, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading, Button, Input, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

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
            <span className="text-status-success font-bold">{t('retentionValue')}</span>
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
                    ? t('form.buttonSecured')
                    : isSubmitting
                      ? t('form.buttonSubmitting')
                      : t('form.buttonIdle')}
                </Button>
              </div>
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
