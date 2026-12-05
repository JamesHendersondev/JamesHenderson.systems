'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

interface SystemArchitectLogType {
  readonly subtitle: string;
  readonly title: string;
  readonly text: string;
}

const renderText = (text: string) => {
  return text.split(/(<bold>[\s\S]*?<\/bold>)/g).map((part) => {
    if (part.startsWith('<bold>') && part.endsWith('</bold>')) {
      const content = part.slice(6, -7);
      return (
        <strong key={`bold-${content}`} className="font-extrabold text-white">
          {content}
        </strong>
      );
    }
    return part;
  });
};

const TextSection = ({ subtitle, title, text }: SystemArchitectLogType) => (
  <StaggerItem variant="rise" className="flex flex-col gap-4">
    <span className="font-mono text-xs font-semibold uppercase tracking-tight text-primary-signal">
      {subtitle}
    </span>
    <div className="flex flex-col gap-3">
      <h3 className="font-clash text-2xl font-bold uppercase text-text-high sm:text-3xl">
        {title}
      </h3>
      <p className="whitespace-pre-line font-sans text-sm leading-relaxed text-zinc-200 sm:font-medium sm:text-base">
        {renderText(text)}
      </p>
    </div>
  </StaggerItem>
);

const HeadshotCard = () => {
  const tSite = useTranslations('site');

  return (
    <StaggerItem
      variant="rise"
      className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.15)]"
    >
      <Image
        src="/images/james.webp"
        alt={`${siteConfig.name} - ${tSite('role')}`}
        fill
        sizes="(min-width: 1024px) 35vw, 90vw"
        priority
        className="object-cover object-top"
      />
    </StaggerItem>
  );
};

interface ResourceRowProps {
  readonly label: string;
  readonly href: string;
  readonly statusText: string;
  readonly showArrow?: boolean;
  readonly download?: string;
}

const ResourceRow = ({ label, href, statusText, showArrow = true, download }: ResourceRowProps) => (
  <a
    href={href}
    target={download ? undefined : '_blank'}
    rel={download ? undefined : 'noopener noreferrer'}
    download={download}
    className="group flex items-center justify-between gap-2 font-mono text-xs transition-colors"
  >
    <span className="truncate text-text-high transition-colors group-hover:text-primary-signal">
      {label}
    </span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-700" />
    <span className="shrink-0 font-bold text-status-success transition-transform group-hover:translate-x-0.5">
      [ {statusText} ]{showArrow ? ' ↗' : ' ↓'}
    </span>
  </a>
);

const ResourceConnectivityCard = () => {
  const tSite = useTranslations('site');

  return (
    <StaggerItem
      variant="rise"
      className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-6 font-mono shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.15)]"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="text-primary-signal">[SYSTEM_RESOURCE_CONNECTIVITY]</span>
        <span className="text-text-dim">NODE_LOC: {tSite('location').split('//')[0]?.trim()}</span>
      </div>

      <div className="flex flex-col gap-5">
        <ResourceRow
          label="01 // GITHUB_NODE_INTERFACE"
          href={siteConfig.links.github}
          statusText="ACTIVE"
        />
        <ResourceRow
          label="02 // LINKEDIN_NODE_INTERFACE"
          href={siteConfig.links.linkedin}
          statusText="ACTIVE"
        />
        <ResourceRow
          label="03 // DATA_PAYLOAD_EXTRACT"
          href={siteConfig.links.resume}
          statusText="RESUME.PDF"
          download="James_Henderson_Resume.pdf"
          showArrow={false}
        />
      </div>

      <span className="text-[10px] text-text-dim">
        SHA256_HASH_AUTH: 007c9d8388204f30cf3c98925dc5c29d602f17a6ca92e7db9ca5d860f6333739
      </span>
    </StaggerItem>
  );
};

export const EngineerSection = () => {
  const t = useTranslations('landing.engineer');
  const logs = t.raw('logs') as readonly SystemArchitectLogType[];

  return (
    <section
      id="the-engineer"
      aria-label="The Engineer Overview and Background"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title={
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 sm:gap-3 transition-colors hover:text-primary-signal"
            >
              <span>{t('header.title')}</span>
              <span className="text-primary-signal text-2xl sm:text-4xl transition-transform group-hover:translate-x-1.5 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
          }
          subtitle={t('header.subtitle')}
          subtitleClassName="text-zinc-400 font-mono"
        />

        <div className="rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            <div className="flex flex-col gap-12 lg:col-span-7">
              {logs.map((entry) => (
                <TextSection key={entry.subtitle} {...entry} />
              ))}
            </div>

            <div className="flex flex-col justify-start gap-6 lg:col-span-5 lg:gap-8">
              <HeadshotCard />
              <ResourceConnectivityCard />
            </div>
          </div>
        </div>
      </Stagger>
    </section>
  );
};
