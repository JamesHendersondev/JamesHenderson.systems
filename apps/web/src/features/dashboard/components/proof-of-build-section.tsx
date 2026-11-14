'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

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
  readonly caseStudyHref?: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly logs: readonly ProjectLogEntry[];
  readonly capabilities: readonly string[];
}

const AXIOM_ITEM: ProjectItem = {
  id: siteConfig.projects.axiomAuth.id,
  sectorId: '01',
  sectorAddr: '0xAXIOM_CORE',
  title: siteConfig.projects.axiomAuth.name,
  githubUrl: siteConfig.projects.axiomAuth.github,
  caseStudyHref: '/axiom',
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
  id: siteConfig.projects.sonderixCore.id,
  sectorId: '02',
  sectorAddr: '0xSONDERIX_SUB',
  title: siteConfig.projects.sonderixCore.name,
  githubUrl: siteConfig.projects.sonderixCore.github,
  caseStudyHref: '/sonderix',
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
  id: siteConfig.projects.aiCommitGen.id,
  sectorId: '03',
  sectorAddr: '0xSEMANTIC_REF',
  title: siteConfig.projects.aiCommitGen.name,
  githubUrl: siteConfig.projects.aiCommitGen.github,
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

const getStaggerClasses = (
  index: number,
): { readonly cardWidth: string; readonly offset: string; readonly lineWidth: string } => {
  if (index === 0) {
    return {
      cardWidth: 'lg:w-[92%] xl:w-[86%]',
      offset: 'lg:ml-0',
      lineWidth: 'w-24 xl:w-28',
    };
  }
  if (index === 1) {
    return {
      cardWidth: 'lg:w-[92%] xl:w-[86%]',
      offset: 'lg:ml-[4%] xl:ml-[7%]',
      lineWidth: 'w-36 xl:w-48',
    };
  }
  return {
    cardWidth: 'lg:w-[92%] xl:w-[86%]',
    offset: 'lg:ml-[8%] xl:ml-[14%]',
    lineWidth: 'w-48 xl:w-64',
  };
};

const BackgroundCodeWatermark = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-6 top-24 z-0 hidden select-none font-mono text-xs leading-5 text-white opacity-10 blur-[0.5px] lg:left-28 lg:block"
  >
    <pre className="font-mono">
      {`// [01] SYSTEM_CORE: DATA_MODELING (PRISMA)
// Location: packages/database/prisma/schema.prisma

model User {
  id                String     @id @default(cuid())
  email             String     @unique
  name              String?
  role              Role       @default(MEMBER)
  status            UserStatus @default(ACTIVE)
  emailVerified     DateTime?
  sessions          Session[]
  subscription      Subscription?
}

model Session {
  id                String    @id @default(cuid())
  userId            String
  tokenHash         String    @unique @map("token_hash")
  expires           DateTime
  ipAddress         String
  user              User      @relation(fields: [userId], references: [id])
}

// [02] ASYNC_PIPELINE: TRANSACTIONAL_OUTBOX
// Location: apps/webhook-worker/src/index.ts

export async function processOutbox() {
  const batch = await db.outbox.findMany({
    where: { status: 'PENDING' },
    take: 100,
    orderBy: { createdAt: 'asc' }
  });
  for (const event of batch) {
    await producer.publish(redisConstants.stream.authEvents, event.eventName, event.payload);
    await repo.markProcessed(event.id);
  }
}

// [03] EDGE_SECURITY: V8_ISOLATE_MIDDLEWARE
// Location: apps/auth-edge/src/index.ts

app.use('*', secureHeaders({
  strictTransportSecurity: 'max-age=63072000; includeSubDomains; preload',
  contentSecurityPolicy: { defaultSrc: ["'none'"] }
}));`}
    </pre>
  </div>
);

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

const CardHeaderRow = ({
  id,
  githubUrl,
  caseStudyHref,
}: {
  readonly id: string;
  readonly githubUrl: string;
  readonly caseStudyHref?: string;
}) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] font-bold text-text-high uppercase sm:text-xs">
        [ PROJECT_ID: {id} ]
      </span>
      {caseStudyHref && (
        <Link
          href={caseStudyHref}
          className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-primary-signal transition-colors hover:text-white"
        >
          <span>[ VIEW_CASE_STUDY ]</span>
          <span>↗</span>
        </Link>
      )}
    </div>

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

const CardVisual = ({
  src,
  alt,
  href,
}: {
  readonly src: string;
  readonly alt: string;
  readonly href?: string;
}) => {
  const content = (
    <div className="relative aspect-4/3 w-full max-w-85 sm:max-w-105">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="object-contain object-center transition-transform duration-300 group-hover:scale-102"
        priority
      />
    </div>
  );

  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden py-4 lg:w-[48%] lg:py-0">
      {href ? (
        <Link href={href} className="group block focus-visible:outline-none">
          {content}
        </Link>
      ) : (
        content
      )}
    </div>
  );
};

const ProjectCard = ({
  project,
  cardWidth,
  offsetClass,
}: {
  readonly project: ProjectItem;
  readonly cardWidth: string;
  readonly offsetClass: string;
}) => (
  <StaggerItem
    variant="rise"
    className={`flex w-full min-w-0 transition-transform ${cardWidth} ${offsetClass}`}
  >
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-white/10 bg-black p-5 sm:p-8 xl:p-10 lg:flex-row lg:items-center shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.1)]"
      >
        <div className="flex w-full flex-col justify-between gap-5 lg:w-[52%]">
          <CardHeaderRow
            id={project.id}
            githubUrl={project.githubUrl}
            caseStudyHref={project.caseStudyHref}
          />
          {project.caseStudyHref ? (
            <Link
              href={project.caseStudyHref}
              className="group/title inline-flex items-center gap-2 text-text-high transition-colors hover:text-primary-signal"
            >
              <h3 className="font-clash text-3xl font-bold tracking-wide uppercase sm:text-4xl md:text-5xl">
                {project.title}
              </h3>
              <span className="text-primary-signal text-2xl transition-transform group-hover/title:translate-x-1 group-hover/title:-translate-y-0.5">
                ↗
              </span>
            </Link>
          ) : (
            <h3 className="font-clash text-3xl font-bold tracking-wide text-text-high uppercase sm:text-4xl md:text-5xl">
              {project.title}
            </h3>
          )}
          <div className="flex flex-col gap-4">
            {project.logs.map((log) => (
              <LogBlock key={log.tag} entry={log} />
            ))}
          </div>
          <CapabilitiesGroup capabilities={project.capabilities} />
        </div>
        <CardVisual src={project.imageSrc} alt={project.imageAlt} href={project.caseStudyHref} />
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
        <StatusBeacon variant="primary" size="sm" />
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
    {PROJECTS.map((project, index) => {
      const { lineWidth } = getStaggerClasses(index);
      return (
        <SectorRailItem
          key={project.id}
          sectorId={project.sectorId}
          sectorAddr={project.sectorAddr}
          lineWidth={lineWidth}
        />
      );
    })}
  </aside>
);

export const ProofOfBuildSection = () => {
  const t = useTranslations('landing.proofOfBuild.header');

  return (
    <section
      id="proof-of-build"
      aria-label="Proof of Build Project Showcase"
      className="relative flex w-full flex-col gap-10"
    >
      <BackgroundCodeWatermark />
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="right"
          title={t('title')}
          subtitle={t('subtitle')}
          status={<HeaderProbe />}
        />
        <div className="relative flex w-full flex-col gap-6 lg:pl-28 xl:pl-36">
          <SectorRail />
          <div className="flex flex-col gap-8">
            {PROJECTS.map((project, index) => {
              const { cardWidth, offset } = getStaggerClasses(index);
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  cardWidth={cardWidth}
                  offsetClass={offset}
                />
              );
            })}
          </div>
        </div>
      </Stagger>
    </section>
  );
};
