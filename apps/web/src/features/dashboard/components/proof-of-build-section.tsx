'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui/animated-border';

export interface ProjectLogEntry {
  readonly tag: string;
  readonly content: string;
}

export interface ProjectItem {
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
  imageSrc: '/images/proof-of-build/axiom-auth.png',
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
  imageSrc: '/images/proof-of-build/sonderix-core.png',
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
  imageSrc: '/images/proof-of-build/ai-commit-gen.png',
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
  <span className="inline-flex items-center rounded-sm border border-border-subtle bg-transparent px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-primary-signal uppercase transition-colors hover:border-primary-signal hover:text-text-high">
    [ {label} ]
  </span>
);

const LogBlock = ({ entry }: { readonly entry: ProjectLogEntry }) => (
  <div className="flex flex-col gap-1.5">
    <span className="font-mono text-xs font-semibold tracking-wider text-primary-signal uppercase">
      {entry.tag}
    </span>
    <p className="font-sans text-xs leading-relaxed text-text-muted sm:text-sm">{entry.content}</p>
  </div>
);

const CapabilitiesGroup = ({ capabilities }: { readonly capabilities: readonly string[] }) => (
  <div className="flex flex-col gap-2 pt-2">
    <span className="font-mono text-[10px] font-semibold tracking-widest text-text-dim uppercase">
      CAPABILITIES
    </span>
    <div className="flex flex-wrap gap-2">
      {capabilities.map((cap) => (
        <CapabilityBadge key={cap} label={cap} />
      ))}
    </div>
  </div>
);

const CardMeta = ({ id, githubUrl }: { readonly id: string; readonly githubUrl: string }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="font-mono text-[10px] text-text-dim uppercase sm:text-xs">
      [ PROJECT_ID: {id} ]
    </span>
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Project Source Code on GitHub"
      className="flex size-7 items-center justify-center rounded-lg border border-border-subtle bg-black text-zinc-400 transition-all hover:scale-110 hover:border-primary-signal hover:text-white active:scale-95"
    >
      <Image src="/icon/Github.svg" width={16} height={16} alt="GitHub icon" priority />
    </a>
  </div>
);

const CardTitle = ({ title }: { readonly title: string }) => (
  <h3 className="font-clash text-3xl font-extrabold tracking-wide text-text-high uppercase sm:text-4xl md:text-5xl">
    {title}
  </h3>
);

const CardVisual = ({ src, alt }: { readonly src: string; readonly alt: string }) => (
  <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl p-2 lg:h-full lg:w-5/12 lg:min-w-80">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,91,255,0.12)_0%,transparent_70%)]"
    />
    <div className="relative h-full w-full">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
        priority
      />
    </div>
  </div>
);

const ProjectCard = ({ project }: { readonly project: ProjectItem }) => (
  <StaggerItem variant="rise" className="flex w-full min-w-0">
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-8 p-6 sm:p-8 xl:p-10 lg:flex-row lg:items-center"
      >
        <div className="flex w-full flex-col justify-between gap-6 lg:w-7/12">
          <CardMeta id={project.id} githubUrl={project.githubUrl} />
          <CardTitle title={project.title} />
          <div className="flex flex-col gap-5">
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
}: {
  readonly sectorId: string;
  readonly sectorAddr: string;
}) => (
  <div className="flex flex-col items-center gap-4">
    <span className="font-mono text-xs font-bold text-primary-signal">{sectorId}</span>
    <span className="rotate-180 font-mono text-[9px] tracking-widest text-text-dim uppercase [writing-mode:vertical-rl]">
      [ SECTOR_{sectorId} {'//'} ADDR: {sectorAddr} ]
    </span>
    <div className="relative flex h-8 w-px items-center justify-center bg-primary-signal/40">
      <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-primary-signal shadow-[0_0_8px_rgba(46,91,255,0.8)]" />
    </div>
  </div>
);

const SectorRail = () => (
  <aside
    aria-hidden="true"
    className="absolute bottom-6 left-0 top-6 hidden w-16 select-none flex-col justify-around border-r border-border-subtle/50 py-12 lg:flex"
  >
    {PROJECTS.map((project) => (
      <SectorRailItem
        key={project.id}
        sectorId={project.sectorId}
        sectorAddr={project.sectorAddr}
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
      <div className="relative flex w-full flex-col gap-6 lg:pl-20">
        <SectorRail />
        <div className="flex flex-col gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Stagger>
  </section>
);
