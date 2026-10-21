import * as m from 'motion/react-m';
import Image from 'next/image';
import * as React from 'react';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';

const HeaderTitle = () => (
  <div className="flex flex-col gap-1">
    <StaggerItem variant="slide">
      <h2 className="font-clash text-4xl font-extrabold tracking-wider text-text-high uppercase sm:text-6xl xl:text-7xl">
        <span className="relative inline-grid">
          <span className="col-start-1 row-start-1">ARSENAL</span>
          <span
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 bg-[url('/NoiseAndTexture.svg')] bg-repeat bg-clip-text text-transparent opacity-20 [-webkit-background-clip:text]"
          >
            ARSENAL
          </span>
        </span>
      </h2>
    </StaggerItem>
    <StaggerItem variant="fade">
      <span className="font-mono text-xs font-semibold tracking-widest text-primary-signal uppercase sm:text-sm">
        [STATUS: FULLY_OPERATIONAL]
      </span>
    </StaggerItem>
  </div>
);

const HeaderTelemetry = () => (
  <StaggerItem
    variant="fade"
    className="flex flex-col gap-0.5 font-mono text-[10px] text-primary-signal sm:items-end sm:text-xs"
  >
    <span>[ LOAD_BALANCER: ACTIVE ]</span>
    <span>[ NODE_COUNT: 12 ]</span>
    <span>[ UPTIME: 99.998% ]</span>
  </StaggerItem>
);

const ArsenalHeader = () => (
  <div className="z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
    <HeaderTitle />
    <HeaderTelemetry />
  </div>
);

const TechBadge = ({ label }: { readonly label: string }) => (
  <span className="inline-flex items-center rounded-sm border border-primary-signal/40 bg-primary-signal/5 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-primary-signal uppercase transition-colors hover:border-primary-signal hover:text-text-high">
    {label}
  </span>
);

const TagList = ({ tags }: { readonly tags: readonly string[] }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <TechBadge key={tag} label={tag} />
    ))}
  </div>
);

const TrendLine = ({ points }: { readonly points: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 40 12"
    preserveAspectRatio="none"
    className="h-4 w-24 flex-none fill-none stroke-primary-signal stroke-1"
  >
    <path d={points} />
  </svg>
);

const cardClass =
  'border-border-subtle/60 hover:border-primary-signal hover:shadow-[0_0_30px_rgba(46,91,255,0.25)] focus-within:border-primary-signal focus-within:shadow-[0_0_30px_rgba(46,91,255,0.25)]';

const ArsenalCard = ({
  className = '',
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}) => (
  <StaggerItem variant="rise" className={`flex ${className}`}>
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className={`relative flex min-w-0 w-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border bg-black/80 p-5 transition-[border-color,box-shadow] duration-300 sm:p-6 xl:p-8 ${cardClass}`}
    >
      {children}
    </m.article>
  </StaggerItem>
);

const CardCopy = ({
  sysRef,
  title,
  description,
}: {
  readonly sysRef: string;
  readonly title: string;
  readonly description: string;
}) => (
  <div className="flex min-w-0 flex-col gap-3">
    <span className="font-mono text-[9px] text-text-dim uppercase">[ SYS_REF: {sysRef} ]</span>
    <div className="flex flex-col gap-2 xl:pt-16">
      <h3 className="font-clash text-2xl font-bold tracking-wide text-text-high uppercase sm:text-3xl">
        {title}
      </h3>
      <p className="max-w-sm font-sans text-xs leading-relaxed text-text-muted">{description}</p>
    </div>
  </div>
);

const CardBody = ({
  stackUntilXl = false,
  children,
}: {
  readonly stackUntilXl?: boolean;
  readonly children: React.ReactNode;
}) => (
  <div
    className={`flex flex-col justify-between gap-6 xl:flex-row xl:items-stretch xl:gap-8 ${
      stackUntilXl ? '' : 'md:flex-row md:items-stretch lg:flex-col'
    }`}
  >
    {children}
  </div>
);

const metricRowClass =
  'border-border-subtle/50 flex items-center justify-between gap-3 border-b pb-3';

const LiveMetricsPanel = () => (
  <div className="flex w-full flex-col gap-4 font-mono md:w-64 md:flex-none lg:w-full xl:w-64">
    <span className="text-xs font-semibold tracking-widest text-primary-signal uppercase">
      LIVE METRICS
    </span>
    <div className="flex flex-col gap-4">
      <div className={metricRowClass}>
        <div className="flex flex-col">
          <span className="text-xs text-text-muted">REQ / SEC</span>
          <span className="text-xs text-text-high">2,842</span>
        </div>
        <TrendLine points="M0 9 L8 4 L16 9 L24 2 L32 7 L40 3" />
      </div>
      <div className={metricRowClass}>
        <div className="flex flex-col">
          <span className="text-xs text-text-muted">DB POOL</span>
          <span className="text-xs text-text-high">16 / 20</span>
        </div>
        <div aria-hidden="true" className="flex h-6 items-end gap-1">
          <span className="h-3 w-1.5 bg-primary-signal" />
          <span className="h-5 w-1.5 bg-primary-signal" />
          <span className="h-4 w-1.5 bg-primary-signal" />
          <span className="h-6 w-1.5 bg-primary-signal" />
          <span className="h-3 w-1.5 bg-primary-signal" />
          <span className="h-5 w-1.5 bg-primary-signal" />
        </div>
      </div>
      <div className={metricRowClass}>
        <div className="flex flex-col">
          <span className="text-xs text-text-muted">P95 LATENCY</span>
          <span className="text-xs text-text-high">28 MS</span>
        </div>
        <TrendLine points="M0 8 L10 5 L20 10 L30 3 L40 6" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-text-muted">ERROR RATE</span>
          <span className="text-xs text-primary-signal">0.02%</span>
        </div>
        <TrendLine points="M0 10 L25 10 L30 4 L35 10 L40 10" />
      </div>
    </div>
  </div>
);

const backendTags = ['NODE JS', 'TYPESCRIPT', 'HONO (EDGE)', 'DRIZZLE ORM', 'POSTGRESQL'] as const;

const BackendCard = () => (
  <ArsenalCard className="lg:flex-[1.2]">
    <CardBody>
      <CardCopy
        sysRef="BACKEND_CORE_V1.0"
        title="DISTRIBUTED BACKENDS"
        description="Engineering high-velocity, modular monoliths and edge-native APIs with strict type-safety and hexagonal architecture."
      />
      <LiveMetricsPanel />
    </CardBody>
    <TagList tags={backendTags} />
  </ArsenalCard>
);

const securityLogs = [
  { line: '1024', tag: '[AUTH]', text: 'Initializing OAuth 2.1 Authorization Server...' },
  { line: '1025', tag: '[AUTH]', text: 'PKCE Required: true' },
  { line: '1026', tag: '[AUTH]', text: 'Token Endpoint: /oauth/token' },
  { line: '1027', tag: '[AUTH]', text: 'Grant Types: Authorization Code, Refresh Token' },
  { line: '1030', tag: '[TOKEN]', text: 'Generating PASETO (v4.local) access token...' },
  { line: '1031', tag: '[TOKEN]', text: 'Claims: sub, aud, exp, iat, jti' },
  { line: '1032', tag: '[TOKEN]', text: 'Signed: Ed25519' },
  { line: '1033', tag: '[TOKEN]', text: 'Token Length: 215 bytes' },
  { line: '1036', tag: '[HASH]', text: 'Argon2id Hashing Password...' },
  { line: '1037', tag: '[HASH]', text: 'Params: m=64MiB, t=3, p=1' },
  { line: '1038', tag: '[HASH]', text: 'Salt: 7f3a2c9b...e1d4a7f2' },
  { line: '1039', tag: '[HASH]', text: 'Hash Generated Successfully' },
  { line: '1042', tag: '[AUDIT]', text: 'Security Headers: OK' },
  { line: '1043', tag: '[AUDIT]', text: 'Rate Limiting: ACTIVE' },
  { line: '1044', tag: '[AUDIT]', text: 'Anomaly Detection: NORMAL' },
  { line: '1045', tag: '[AUDIT]', text: 'System Secure. All Protocols Operational.' },
] as const;

const SecurityTerminal = () => (
  <div className="flex w-full min-w-0 flex-col gap-1 font-mono text-[9px] leading-tight xl:flex-1">
    {securityLogs.map((log) => (
      <div key={log.line} className="flex items-start gap-2">
        <span className="flex-none text-primary-signal">{log.line}</span>
        <span className="min-w-0 wrap-break-word text-text-muted">
          {log.tag} {log.text}
        </span>
      </div>
    ))}
  </div>
);

const securityTags = ['OIDC', 'TOTP', 'KMS', 'PASETO', 'ARGON2ID'] as const;

const SecurityCard = () => (
  <ArsenalCard className="lg:flex-1">
    <CardBody stackUntilXl>
      <div className="xl:w-60 xl:flex-none">
        <CardCopy
          sysRef="SECURITY_LAYER_V1.0"
          title="SECURITY PROTOCOL"
          description="Implementing modern authentication standards and cryptographic practices to ensure data integrity and user trust."
        />
      </div>
      <SecurityTerminal />
    </CardBody>
    <TagList tags={securityTags} />
  </ArsenalCard>
);

const pipelineSteps = ['BUILD', 'TEST', 'SCAN', 'DEPLOY'] as const;

const PipelineNode = ({ label }: { readonly label: string }) => (
  <div className="flex items-center justify-center rounded-lg border border-border-subtle bg-black px-4 py-3 text-center text-[9px] font-semibold tracking-wider text-text-high">
    {label}
  </div>
);

const InfraPipeline = () => (
  <div className="flex w-full flex-col items-center gap-4 font-mono md:w-64 md:flex-none lg:w-full xl:w-64">
    <div className="flex items-center justify-center gap-6">
      <PipelineNode label="DOCKER" />
      <span className="text-primary-signal">→</span>
      <PipelineNode label="CLOUDFLARE" />
    </div>
    <div className="h-6 w-full max-w-56 border-x border-t border-dashed border-primary-signal/40" />
    <PipelineNode label="GITHUB ACTIONS" />
    <div className="flex items-center justify-center gap-2 text-[9px]">
      {pipelineSteps.map((step, idx) => (
        <React.Fragment key={step}>
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-signal text-[9px] text-text-high">
              ✓
            </span>
            <span className="text-text-muted">{step}</span>
          </div>
          {idx < pipelineSteps.length - 1 && <span className="text-primary-signal">→</span>}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const infraTags = ['DOCKER', 'CLOUDFLARE', 'CLICKHOUSE', 'REDIS'] as const;

const InfraCard = () => (
  <ArsenalCard className="lg:flex-[0.85]">
    <CardBody>
      <CardCopy
        sysRef="INFRA_OPS_V1.0"
        title="EDGE INFRA"
        description="Resilient deployment pipelines and high-velocity data ingestion layers."
      />
      <InfraPipeline />
    </CardBody>
    <TagList tags={infraTags} />
  </ArsenalCard>
);

const blockClass = 'border-border-subtle bg-bg-elevated/20 rounded border';

const InterfaceBlueprint = () => (
  <div className="flex w-full flex-col gap-2 font-mono text-[8px] md:w-72 md:flex-none lg:w-full xl:w-72">
    <span className="text-center text-text-dim">X: 728 / Y: 48</span>
    <div className="flex items-center gap-2">
      <span className="hidden w-12 flex-none text-text-dim xl:block">
        X: 40
        <br />
        Y: 100
      </span>
      <div className="flex w-full min-w-0 flex-col gap-2 rounded border border-primary-signal/40 bg-black p-3">
        <div className="flex items-center justify-between text-primary-signal/80">
          <span>TRIAD DOCK BLUEPRINT V1.2</span>
          <span aria-hidden="true">•••</span>
        </div>
        <div className="flex gap-2">
          <div className="flex flex-1 flex-col gap-2">
            <div className={`${blockClass} h-14`} />
            <div className="grid grid-cols-4 gap-1.5">
              <div className={`${blockClass} h-5`} />
              <div className={`${blockClass} h-5`} />
              <div className={`${blockClass} h-5`} />
              <div className={`${blockClass} h-5`} />
            </div>
          </div>
          <div className={`${blockClass} w-10 flex-none`} />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className={`${blockClass} h-8`} />
          <div className={`${blockClass} h-8`} />
          <div className={`${blockClass} h-8`} />
        </div>
      </div>
      <span className="hidden w-12 flex-none text-text-dim xl:block">
        X: 1398
        <br />
        Y: 100
      </span>
    </div>
    <span className="text-center text-text-dim">X: 728 / Y: 48</span>
  </div>
);

const interfaceTags = ['NEXT.JS 15', 'REACT', 'TAILWIND CSS 4', 'FRAMER MOTION', 'GSAP'] as const;

const InterfaceCard = () => (
  <ArsenalCard className="lg:flex-[1.15]">
    <CardBody>
      <CardCopy
        sysRef="UI_SUBSYSTEM_V1.0"
        title="PIXEL-PERFECT INTERFACES"
        description="Translating complex data into intuitive, Tier-1 SaaS dashboards using modern rendering patterns."
      />
      <InterfaceBlueprint />
    </CardBody>
    <TagList tags={interfaceTags} />
  </ArsenalCard>
);

const ArsenalBackground = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
  >
    <div className="opacity-40">
      <Image
        src="/NoiseAndTexture.svg"
        alt=""
        fill
        sizes="(min-width: 1360px) 1360px, 100vw"
        className="object-cover object-center opacity-15"
      />
      <div className="absolute inset-0 bg-[radial-gradient(#D9D9D9_1px,transparent_1px)] bg-size-[28px_28px] opacity-15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.6)_50%,#000000_80%)]" />
    </div>
  </div>
);

export const ArsenalSection = () => (
  <section
    id="arsenal-matrix"
    aria-label="Technical Arsenal and Systems Telemetry"
    className="relative flex w-full flex-col gap-8"
  >
    <Stagger trigger="view" className="flex flex-col gap-8">
      <ArsenalHeader />
      <div className="z-10 flex flex-col gap-4 lg:gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          <BackendCard />
          <SecurityCard />
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          <InfraCard />
          <InterfaceCard />
        </div>
      </div>
    </Stagger>
    <ArsenalBackground />
  </section>
);
