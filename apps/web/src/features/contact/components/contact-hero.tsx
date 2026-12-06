'use client';

import { ArrowUpRight, Clock, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

interface InfoRowProps {
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly value: React.ReactNode;
}

const InfoRow = ({ icon, label, value }: InfoRowProps) => (
  <div className="flex items-center justify-between gap-3 font-mono text-xs">
    <span className="flex items-center gap-2 text-text-muted">
      {icon}
      <span className="truncate">{label}</span>
    </span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-700" />
    <span className="shrink-0 font-medium text-text-high">{value}</span>
  </div>
);

const DirectDispatchCard = () => {
  const t = useTranslations('contact.hero');

  return (
    <div className="relative flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/80 p-5 font-mono shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
        <span className="font-bold text-white uppercase">[ DIRECT_COMMUNICATION_CHANNEL ]</span>
        <span className="flex items-center gap-1.5 text-status-success font-semibold">
          <StatusBeacon variant="success" size="sm" pulse />
          {t('statusActive')}
        </span>
      </div>

      <div className="flex flex-col gap-3.5">
        <InfoRow
          icon={<Mail aria-hidden="true" className="size-3.5 text-primary-signal" />}
          label={t('emailLabel')}
          value={
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="inline-flex items-center gap-1 text-primary-signal hover:underline"
            >
              <span>{siteConfig.links.email}</span>
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </a>
          }
        />
        <InfoRow
          icon={<Clock aria-hidden="true" className="size-3.5 text-zinc-400" />}
          label={t('responseLabel')}
          value="< 24 HOURS"
        />
        <InfoRow
          icon={<MapPin aria-hidden="true" className="size-3.5 text-zinc-400" />}
          label={t('baseLabel')}
          value={`${siteConfig.location} (${siteConfig.timezoneLabel})`}
        />
        <InfoRow
          icon={<ShieldCheck aria-hidden="true" className="size-3.5 text-status-success" />}
          label={t('privacyLabel')}
          value="90-DAY RETENTION"
        />
      </div>

      <div className="border-t border-white/5 pt-3 text-[10px] text-zinc-400 leading-relaxed">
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
      className="relative flex w-full flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-14 shadow-2xl"
    >
      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-8">
        <SectionHeader
          align="center"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-zinc-400 font-mono tracking-wider"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-4 lg:col-span-6">
            <h3 className="font-clash text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide">
              {t('rolesHeader')}
            </h3>
            <p className="font-sans text-sm text-zinc-300 leading-relaxed">
              {t('rolesDescription')}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-md border border-primary-signal/40 bg-primary-signal/10 px-3 py-1 font-mono text-xs text-primary-signal font-semibold">
                FULL-STACK SYSTEMS ENGINEER
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200 font-semibold">
                DISTRIBUTED BACKEND ARCHITECT
              </span>
            </div>
          </StaggerItem>

          <StaggerItem variant="rise" className="lg:col-span-6">
            <DirectDispatchCard />
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
