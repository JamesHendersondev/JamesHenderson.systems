'use client';

import { ArrowUpRight, Clock, Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

interface InfoRowProps {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly value: React.ReactNode;
}

const InfoRow = ({ icon, label, value }: InfoRowProps) => (
  <div className="flex min-w-0 flex-col items-start gap-1 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3">
    <span className="flex min-w-0 items-center gap-2 text-text-muted">
      {icon}
      <span className="wrap-break-word">{label}</span>
    </span>
    <span
      aria-hidden="true"
      className="mx-2 hidden h-px flex-1 border-b border-dotted border-zinc-700 sm:block"
    />
    <span className="min-w-0 font-medium text-text-high wrap-anywhere sm:text-right">{value}</span>
  </div>
);

const DirectDispatchCard = () => {
  const t = useTranslations('contact.hero');

  return (
    <div className="relative flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/80 p-5 font-mono shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs">
        <span className="min-w-0 font-bold text-white uppercase wrap-anywhere">
          <BreakableHeading text={t('channelHeader')} />
        </span>
        <span className="flex shrink-0 items-center gap-2.5 text-status-success font-semibold">
          <StatusBeacon variant="success" size="sm" pulse />
          {t('statusActive')}
        </span>
      </div>

      <div className="flex flex-col gap-3.5">
        <InfoRow
          icon={<Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary-signal" />}
          label="EMAIL"
          value={
            <a href={siteConfig.links.email} className="text-primary-signal hover:underline">
              {siteConfig.emailDisplay}
            </a>
          }
        />
        <InfoRow
          icon={<Globe aria-hidden="true" className="size-3.5 shrink-0 text-primary-signal" />}
          label={t('profileLabel')}
          value={
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary-signal hover:underline"
            >
              <span>in/jameshendersondev</span>
              <ArrowUpRight aria-hidden="true" className="size-3 shrink-0" />
            </a>
          }
        />
        <InfoRow
          icon={<Clock aria-hidden="true" className="size-3.5 shrink-0 text-zinc-400" />}
          label={t('responseLabel')}
          value={t('responseValue')}
        />
        <InfoRow
          icon={<MapPin aria-hidden="true" className="size-3.5 shrink-0 text-zinc-400" />}
          label={t('baseLabel')}
          value={`${siteConfig.location} (${siteConfig.timezoneLabel})`}
        />
        <InfoRow
          icon={
            <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-status-success" />
          }
          label={t('privacyLabel')}
          value={
            <Link href="/privacy" className="text-status-success hover:underline">
              {t('privacyValue')} ↗
            </Link>
          }
        />
      </div>

      <div className="border-t border-white/5 pt-3 text-xs text-zinc-300 leading-relaxed">
        {t('privacyNotice')}
      </div>
    </div>
  );
};

export const ContactHero = () => {
  const t = useTranslations('contact.hero');

  return (
    <section
      id="contact-hero"
      aria-label="Direct Communication and Ingestion Overview"
      className="relative flex w-full min-w-0 flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-black p-5 sm:p-10 lg:p-14 shadow-2xl"
    >
      <Stagger trigger="mount" className="relative z-10 flex min-w-0 flex-col gap-8">
        <SectionHeader
          align="center"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-zinc-400 font-mono tracking-wider"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex min-w-0 flex-col gap-4 lg:col-span-6">
            <h3 className="font-clash text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide">
              {t('rolesHeader')}
            </h3>
            <p className="font-sans text-sm text-zinc-300 leading-relaxed">
              {t('rolesDescription')}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-md border border-primary-signal/40 bg-primary-signal/10 px-3 py-1 font-mono text-xs text-primary-signal font-semibold">
                {t('roleBadge1')}
              </span>
            </div>
          </StaggerItem>

          <StaggerItem variant="rise" className="min-w-0 lg:col-span-6">
            <DirectDispatchCard />
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
