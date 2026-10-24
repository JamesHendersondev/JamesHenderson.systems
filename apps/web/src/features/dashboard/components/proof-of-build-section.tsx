'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui/animated-border';

interface ProjectLogEntry {
  readonly tag: string;
  readonly content: string;
}

interface ProjectItem {
  readonly id: string;
  readonly sectorId: string;
  readonly sectorAddr: string;
  readonly title: string;
  readonly githubUrl: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly logs: readonly ProjectLogEntry[];
  readonly capabilities: readonly string[];
}

const AXIOM_ITEM: ProjectItem = {
  id: 'AX-01',
  sectorId: '01',
  sectorAddr: '0xAXIOM_CORE',
  title: 'AXIOM_AUTH',
  githubUrl: 'https://github.com/james',
  imageSrc: '/images/proof-of-build/AxiomAuth.png',
  imageAlt: 'Axiom Auth PASETO v4 isolate telemetry chamber',
  logs: [
    {
      tag: '[ LOG_ENTRY: TRUST_DECAY ]',
      content:
        'Legacy auth systems leak trust. JWTs are predictable, sessions are fragile, and scaling edge auth is a nightmare.',
    },
    {
      tag: '[ LOG_ENTRY: ISOLATE_RESOLUTION ]',
      content:
        'PASETO v4 + Cloudflare Workers + Upstash Redis. Stateless, tamper-proof sessions with cryptographic guarantees and <20ms verification.',
    },
  ],
  capabilities: ['ED25519', 'PASETO_V4', 'HONO', 'DRIZZLE'],
};

const SONDERIX_ITEM: ProjectItem = {
  id: 'SX-01',
  sectorId: '02',
  sectorAddr: '0xSONDERIX_SUB',
  title: 'SONDERIX_CORE',
  githubUrl: 'https://github.com/james',
  imageSrc: '/images/proof-of-build/SonderixCore.png',
  imageAlt: 'Sonderix Core hexagonal billing engine model',
  logs: [
    {
      tag: '[ LOG_ENTRY: DOMAIN_ENTROPY ]',
      content:
        'Monetization logic scattered across services leads to billing bugs, failed payments, and angry customers.',
    },
    {
      tag: '[ LOG_ENTRY: PIPELINE_LOGIC ]',
      content:
        'Centralized billing domain with Stripe subscriptions, usage tracking, and idempotent webhooks. Scalable, observable, and fraud-resistant.',
    },
  ],
  capabilities: ['STRIPE', 'TYPESCRIPT', 'BULLMQ', 'POSTGRES'],
};

const COMMIT_GEN_ITEM: ProjectItem = {
  id: 'CG-01',
  sectorId: '03',
  sectorAddr: '0xSEMANTIC_REF',
  title: 'AI_COMMIT_GEN',
  githubUrl: 'https://github.com/james',
  imageSrc: '/images/proof-of-build/AiCommitGen.png',
  imageAlt: 'AI Commit Gen semantic diff terminal engine',
  logs: [
    {
      tag: '[ LOG_ENTRY: SEMANTIC_NOISE ]',
      content: 'Bad commit messages kill velocity and make changelogs useless.',
    },
    {
      tag: '[ LOG_ENTRY: LOGIC_SYNTHESIS ]',
      content:
        'LLM-powered semantic analysis of diffs to generate consistent, informative, and automation-ready Conventional Commits.',
    },
  ],
  capabilities: ['OLLAMA', 'GEMINI', 'COMMANDER', 'ZOD'],
};

const PROJECTS: readonly ProjectItem[] = [AXIOM_ITEM, SONDERIX_ITEM, COMMIT_GEN_ITEM];

const getLineWidth = (index: number): string => {
  if (index === 0) return 'w-16 xl:w-20';
  if (index === 1) return 'w-28 xl:w-40';
  return 'w-40 xl:w-60';
};

const getOffset = (index: number): string => {
  if (index === 1) return 'lg:ml-12 xl:ml-20';
  if (index === 2) return 'lg:ml-24 xl:ml-40';
  return 'lg:ml-0';
};

const HeaderProbe = () => (
  <StaggerItem
    variant="fade"
    className="flex flex-col gap-1 font-mono text-xs text-primary-signal uppercase sm:text-sm"
  >
    <span className="text-base font-bold sm:text-lg">SYSTEM_PROBE: ACTIVE</span>
    <div className="flex flex-col gap-0.5 text-[10px] text-text-dim sm:text-xs">
      <span>[ RECORDS_FOUND: 03 ]</span>
      <span>[ RESOLUTION: STABLE ]</span>
      <span>[ LATENCY: 0.002MS ]</span>
    </div>
  </StaggerItem>
);

const HeaderTitle = () => (
  <div className="flex flex-col gap-1 md:items-end">
    <StaggerItem variant="slide">
      <h2 className="font-clash text-4xl font-extrabold tracking-wider text-text-high uppercase sm:text-6xl xl:text-7xl">
        PROOF_OF_BUILD
      </h2>
    </StaggerItem>
    <StaggerItem variant="fade">
      <span className="font-mono text-[11px] font-semibold tracking-wider text-primary-signal uppercase sm:text-xs">
        [ INTEGRITY: PRODUCTION_READY {'//'} SPEC: 2026_V1 ]
      </span>
    </StaggerItem>
  </div>
);

const ProofOfBuildHeader = () => (
  <header className="z-10 flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-start">
    <HeaderProbe />
    <HeaderTitle />
  </header>
);

const CapabilityBadge = ({ label }: { readonly label: string }) => (
  <span className="inline-flex items-center rounded-sm border border-primary-dim bg-transparent px-2.5 py-1 font-mono text-[10px] font-normal tracking-wider text-text-muted uppercase transition-colors hover:border-primary-signal hover:text-text-high">
    [ {label} ]
  </span>
);

const LogBlock = ({ entry }: { readonly entry: ProjectLogEntry }) => (
  <div className="flex flex-col gap-1">
    <span className="font-mono text-xs font-normal text-primary-signal">{entry.tag}</span>
    <p className="font-sans text-sm font-normal leading-relaxed text-text-muted">{entry.content}</p>
  </div>
);

const CapabilitiesGroup = ({ capabilities }: { readonly capabilities: readonly string[] }) => (
  <div className="flex flex-col gap-2 pt-2">
    <span className="font-mono text-xs font-normal text-primary-signal uppercase">
      Capabilities
    </span>
    <div className="flex flex-wrap gap-2">
      {capabilities.map((cap) => (
        <CapabilityBadge key={cap} label={cap} />
      ))}
    </div>
  </div>
);

const CardHeaderRow = ({ id, githubUrl }: { readonly id: string; readonly githubUrl: string }) => (
  <div className="flex items-center justify-between">
    <span className="font-mono text-[10px] font-bold text-text-high uppercase">
      [ PROJECT_ID: {id} ]
    </span>
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Project Source Code on GitHub"
      className="flex size-8 items-center justify-center rounded-lg border border-border-subtle bg-black text-text-muted transition-all duration-150 hover:scale-110 hover:border-primary-signal hover:text-white active:scale-95"
    >
      <Image src="/icon/Github.svg" width={18} height={18} alt="GitHub icon" priority />
    </a>
  </div>
);

const CardVisual = ({ src, alt }: { readonly src: string; readonly alt: string }) => (
  <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden lg:h-full lg:w-[48%]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -top-6 left-10 size-[420px] rounded-full bg-blue-600/10 blur-3xl"
    />
    <div className="relative h-64 w-full sm:h-72">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="object-contain object-center drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
        priority
      />
    </div>
  </div>
);

const ProjectCard = ({
  project,
  offsetClass,
}: {
  readonly project: ProjectItem;
  readonly offsetClass: string;
}) => (
  <StaggerItem variant="rise" className={`flex w-full min-w-0 transition-transform ${offsetClass}`}>
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-6 sm:p-10 lg:flex-row lg:items-center shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <div className="flex w-full flex-col justify-between gap-5 lg:w-[52%]">
          <CardHeaderRow id={project.id} githubUrl={project.githubUrl} />
          <h3 className="font-clash text-4xl font-bold tracking-wide text-text-high uppercase sm:text-5xl">
            {project.title}
          </h3>
          <div className="flex flex-col gap-4">
            {project.logs.map((log) => (
              <LogBlock key={log.tag} entry={log} />
            ))}
          </div>
          <CapabilitiesGroup capabilities={project.capabilities} />
        </div>
        <CardVisual src={project.imageSrc} alt={project.imageAlt} />
      </AnimatedBorder>
    </m.article>
  </StaggerItem>
);

const SectorRailItem = ({
  sectorId,
  sectorAddr,
  lineWidth,
}: {
  readonly sectorId: string;
  readonly sectorAddr: string;
  readonly lineWidth: string;
}) => (
  <div className="relative flex items-center">
    <div className="flex flex-col items-center gap-4">
      <span className="font-mono text-base font-bold text-primary-signal">{sectorId}</span>
      <span className="rotate-180 font-mono text-xs font-normal tracking-wider text-text-dim uppercase [writing-mode:vertical-rl]">
        [ SECTOR_{sectorId} {'//'} ADDR: <span className="text-primary-signal">{sectorAddr}</span> ]
      </span>
    </div>
    <div className={`relative flex items-center ${lineWidth} pl-4`}>
      <div className="h-px w-full bg-primary-signal/70 shadow-[0_0_8px_rgba(46,91,255,0.4)]" />
      <div className="flex items-center gap-0.5">
        <span className="size-2 rounded-full bg-primary-signal shadow-[0_0_8px_rgba(46,91,255,0.8)]" />
        <span className="size-1 rounded-full bg-blue-950" />
      </div>
    </div>
  </div>
);

const SectorRail = () => (
  <aside
    aria-hidden="true"
    className="absolute bottom-10 left-0 top-16 hidden select-none flex-col justify-between py-12 lg:flex"
  >
    <div className="absolute bottom-12 left-2.5 top-12 w-px bg-primary-signal/30 shadow-[0_0_8px_rgba(46,91,255,0.3)]" />
    {PROJECTS.map((project, index) => (
      <SectorRailItem
        key={project.id}
        sectorId={project.sectorId}
        sectorAddr={project.sectorAddr}
        lineWidth={getLineWidth(index)}
      />
    ))}
  </aside>
);

export const ProofOfBuildSection = () => (
  <section
    id="proof-of-build"
    aria-label="Proof of Build Project Showcase"
    className="relative flex w-full flex-col gap-10"
  >
    <Stagger trigger="view" className="flex flex-col gap-10">
      <ProofOfBuildHeader />
      <div className="relative flex w-full flex-col gap-6 lg:pl-32 xl:pl-44">
        <SectorRail />
        <div className="flex flex-col gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} offsetClass={getOffset(index)} />
          ))}
        </div>
      </div>
    </Stagger>
  </section>
);
