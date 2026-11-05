'use client';

import Image from 'next/image';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui/section-header';
import { siteConfig } from '@/config/site';

interface SystemArchitectLogType {
  readonly subtitle: string;
  readonly title: string;
  readonly text: string;
}

const SYSTEM_ARCHITECT_LOGS: readonly SystemArchitectLogType[] = [
  {
    subtitle: '[ LOG_ENTRY: 05_01_AUTODIDACT_MOAT ]',
    title: 'THE SYSTEM ARCHITECT',
    text: 'James:<B> A self-taught Full Stack Systems Engineer</B> specializing in<B> high-velocity applications, distributed backend systems</B>, and <B>pixel-perfect user interfaces</B>.\n\nMy path into technology was not defined by academic structures. When faced with setbacks early on, I took <B>extreme ownership</B> of my education, <B>trading the traditional classroom for the codebase</B>. My expertise was earned through persistence, brutal trial and error, and <B>thousands of hours of disciplined, independent study.</B>',
  },
  {
    subtitle: '[ LOG_ENTRY: 05_02_ORIGIN_THE_SPARK ]',
    title: 'FROM CONSUMER TO CREATOR',
    text: 'My exposure began in Grade 6 with a mini-laptop. Curiosity evolved from playing software to <B>breaking hardware</B>. By Grade 8, I was opening machines to <B>understand the underlying mechanics.</B>\n\nBuilding a game in FPS Creator proved I could <B>build digital products</B>, not just consume them. Later, selling custom video introductions online proved that the internet <B>rewards skill, execution, and initiative</B>. I realized early on that I could create value on my own terms.',
  },
  {
    subtitle: '[ LOG_ENTRY: 05_03_COMPETENCY_METRICS ]',
    title: 'WHY I AM A STRATEGIC ASSET',
    text: "I bring an <B>autodidact's moat </B>to every engineering project. Having overcome significant challenges including <B>mastering personal communication through pure discipline</B> I can <B>break down complex technical trade-offs </B>for both engineering teams and executive stakeholders.\n\nI view my non-traditional background as undeniable evidence that I can <B>learn under pressure, adapt without guarantees</B>, and deliver <B>elite-level engineering and design output </B>when the odds are stacked against me.",
  },
];

const renderText = (text: string) => {
  return text.split(/(<B>[\s\S]*?<\/B>)/g).map((part) => {
    if (part.startsWith('<B>') && part.endsWith('</B>')) {
      const content = part.slice(3, -4);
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

const HeadshotCard = () => (
  <StaggerItem
    variant="rise"
    className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.15)]"
  >
    <Image
      src="/images/james.webp"
      alt={`${siteConfig.name} - ${siteConfig.role}`}
      fill
      sizes="(min-width: 1024px) 35vw, 90vw"
      priority
      className="object-cover object-top"
    />
  </StaggerItem>
);

interface ResourceRowProps {
  readonly label: string;
  readonly href: string;
  readonly statusText: string;
  readonly showArrow?: boolean;
}

const ResourceRow = ({ label, href, statusText, showArrow = true }: ResourceRowProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-between gap-2 font-mono text-xs transition-colors"
  >
    <span className="truncate text-text-high transition-colors group-hover:text-primary-signal">
      {label}
    </span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-700" />
    <span className="shrink-0 font-bold text-status-success transition-transform group-hover:translate-x-0.5">
      [ {statusText} ]{showArrow ? ' ↗' : ''}
    </span>
  </a>
);

const ResourceConnectivityCard = () => (
  <StaggerItem
    variant="rise"
    className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-6 font-mono shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.15)]"
  >
    <div className="flex items-center justify-between text-xs">
      <span className="text-primary-signal">[SYSTEM_RESOURCE_CONNECTIVITY]</span>
      <span className="text-text-dim">NODE_LOC: {siteConfig.location.split('//')[0]?.trim()}</span>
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
        showArrow={false}
      />
    </div>

    <span className="text-[10px] text-text-dim">
      SHA256_HASH_AUTH: 8f9a2e1d4c7b8a3f9e2d1c7b8a3f9e2
    </span>
  </StaggerItem>
);

export const EngineerSection = () => {
  return (
    <section
      id="the-engineer"
      aria-label="The Engineer Overview and Background"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title="THE ENGINEER"
          subtitle="[ CORE_ID: JAMES_ARMSTRONG ] [ SEC_LVL: 01_AUTODIDACT ]"
          subtitleClassName="text-zinc-400 font-mono"
        />

        <div className="rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            <div className="flex flex-col gap-12 lg:col-span-7">
              {SYSTEM_ARCHITECT_LOGS.map((entry) => (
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
