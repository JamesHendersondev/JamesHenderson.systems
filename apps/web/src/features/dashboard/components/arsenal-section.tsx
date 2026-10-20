import Image from 'next/image';
import * as React from 'react';

const ArsenalBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden z-0"
    >
      <div className="opacity-50">
        <Image
          src="/NoiseAndTexture.svg"
          alt=""
          fill
          priority
          sizes="(min-width: 1360px) 1360px, 100vw"
          className="object-cover object-center opacity-15"
        />
        <div className="flex flex-col w-full gap-8 justify-between opacity-15">
          {Array.from({ length: 16 }, () => crypto.randomUUID()).map((id) => (
            <div key={id} className="flex flex-row w-full justify-between">
              {Array.from({ length: 24 }, () => crypto.randomUUID()).map((id) => (
                <div key={id} className="h-1.5 w-1.5 rounded-full bg-[#D9D9D9]" />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.35)_25%,rgba(0,0,0,0.7)_50%,#000000_75%,#000000_100%)]" />
      </div>
    </div>
  );
};

const ArsenalHeader = () => (
  <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end z-10">
    <div className="flex flex-col gap-1">
      <h2 className="font-clash text-3xl font-extrabold tracking-wider text-text-high uppercase sm:text-5xl">
        <span className="relative inline-grid">
          <span className="col-start-1 row-start-1">ARSENAL</span>
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              col-start-1 row-start-1
              text-transparent
              opacity-[0.2]
              bg-[url('/NoiseAndTexture.svg')]
              bg-repeat
              bg-clip-text
              [-webkit-background-clip:text]
            "
          >
            ARSENAL
          </span>
        </span>
      </h2>

      <span className="font-mono text-xs font-semibold tracking-widest text-primary-signal uppercase">
        [STATUS: FULLY_OPERATIONAL]
      </span>
    </div>

    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-primary-signal sm:text-xs">
      <span>[ LOAD_BALANCER: ACTIVE ]</span>
      <span>[ NODE_COUNT: 12 ]</span>
      <span>[ UPTIME: 99.998% ]</span>
    </div>
  </div>
);

const TechBadge = ({ label }: { readonly label: string }) => (
  <span className="inline-flex items-center rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-primary-signal uppercase transition-colors hover:border-primary-signal hover:text-text-high">
    {label}
  </span>
);

const Sparkline = ({ points }: { readonly points: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 40 12"
    className="h-3 w-10 stroke-primary-signal fill-none stroke-2"
  >
    <path d={points} />
  </svg>
);

const BentoCard = ({
  children,
  isHighlighted = false,
}: {
  readonly children: React.ReactNode;
  readonly isHighlighted?: boolean;
}) => (
  <div
    className={`relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border bg-black p-5 sm:p-6 ${
      isHighlighted
        ? 'border-primary-signal shadow-[0_0_30px_rgba(46,91,255,0.2)]'
        : 'border-border-default'
    }`}
  >
    {children}
  </div>
);

const LiveMetricsPanel = () => (
  <div className="flex w-full flex-col gap-2 rounded-xl border border-border-subtle/50 bg-bg-elevated/40 p-3 font-mono sm:w-52">
    <span className="text-[10px] font-semibold text-primary-signal uppercase">
      [ LIVE METRICS ]
    </span>
    <div className="flex items-center justify-between text-[10px]">
      <span className="text-text-dim">
        REQ / SEC: <strong className="text-text-high">2,842</strong>
      </span>
      <Sparkline points="M0 9 L8 4 L16 9 L24 2 L32 7 L40 3" />
    </div>
    <div className="flex items-center justify-between text-[10px]">
      <span className="text-text-dim">
        DB POOL: <strong className="text-text-high">16 / 20</strong>
      </span>
      <div className="flex h-3 items-end gap-0.5">
        <span className="h-1.5 w-1 bg-primary-signal" />
        <span className="h-2.5 w-1 bg-primary-signal" />
        <span className="h-3 w-1 bg-primary-signal" />
      </div>
    </div>
    <div className="flex items-center justify-between text-[10px]">
      <span className="text-text-dim">
        P95: <strong className="text-text-high">28 MS</strong>
      </span>
      <Sparkline points="M0 8 L10 5 L20 10 L30 3 L40 6" />
    </div>
    <div className="flex items-center justify-between text-[10px]">
      <span className="text-text-dim">
        ERR: <strong className="text-text-high">0.02%</strong>
      </span>
      <Sparkline points="M0 10 L25 10 L30 4 L35 10 L40 10" />
    </div>
  </div>
);

const backendTags = ['NODE JS', 'TYPESCRIPT', 'HONO (EDGE)', 'DRIZZLE ORM', 'POSTGRESQL'] as const;

const BackendCard = () => (
  <BentoCard isHighlighted>
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[9px] text-text-dim uppercase">
          [ SYS_REF: BACKEND_CORE_V1.0 ]
        </span>
        <h3 className="font-clash text-2xl font-bold tracking-wide text-text-high uppercase sm:text-3xl">
          DISTRIBUTED BACKENDS
        </h3>
        <p className="max-w-md font-sans text-xs leading-relaxed text-text-muted">
          Engineering high-velocity, modular monoliths and edge-native APIs with strict type-safety
          and hexagonal architecture.
        </p>
      </div>
      <LiveMetricsPanel />
    </div>
    <div className="flex flex-wrap gap-2 pt-2">
      {backendTags.map((tag) => (
        <TechBadge key={tag} label={tag} />
      ))}
    </div>
  </BentoCard>
);

const securityLogs = [
  { line: '1024', tag: '[AUTH]', text: 'OAuth 2.1 Server initialized' },
  { line: '1025', tag: '[AUTH]', text: 'PKCE verification: S256 required' },
  { line: '1030', tag: '[TOKEN]', text: 'PASETO v4.local issued (Ed25519)' },
  { line: '1036', tag: '[HASH]', text: 'Argon2id (m=64MiB, t=3, p=1) OK' },
  { line: '1043', tag: '[AUDIT]', text: 'Rate limiting: ACTIVE (Redis Lua)' },
  { line: '1045', tag: '[AUDIT]', text: 'System Secure: All protocols OK' },
] as const;

const SecurityTerminal = () => (
  <div className="flex w-full flex-col gap-1.5 rounded-xl border border-border-subtle/50 bg-[#060608] p-3 font-mono text-[10px] sm:w-64">
    <div className="border-b border-border-subtle/40 pb-1 text-[9px] text-text-dim uppercase">
      SECURITY_AUDIT_STREAM
    </div>
    <div className="flex flex-col gap-1 leading-tight">
      {securityLogs.map((log) => (
        <div key={log.line} className="flex items-center gap-1.5">
          <span className="text-text-dim">{log.line}</span>
          <span className="font-semibold text-primary-signal">{log.tag}</span>
          <span className="truncate text-text-muted">{log.text}</span>
        </div>
      ))}
    </div>
  </div>
);

const securityTags = ['OIDC', 'TOTP', 'KMS', 'PASETO', 'ARGON2ID'] as const;

const SecurityCard = () => (
  <BentoCard>
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[9px] text-text-dim uppercase">
          [ SYS_REF: SECURITY_LAYER_V1.0 ]
        </span>
        <h3 className="font-clash text-2xl font-bold tracking-wide text-text-high uppercase sm:text-3xl">
          SECURITY PROTOCOL
        </h3>
        <p className="max-w-md font-sans text-xs leading-relaxed text-text-muted">
          Implementing modern authentication standards and cryptographic practices to ensure data
          integrity and user trust.
        </p>
      </div>
      <SecurityTerminal />
    </div>
    <div className="flex flex-wrap gap-2 pt-2">
      {securityTags.map((tag) => (
        <TechBadge key={tag} label={tag} />
      ))}
    </div>
  </BentoCard>
);

const pipelineSteps = ['BUILD', 'TEST', 'SCAN', 'DEPLOY'] as const;

const InfraPipeline = () => (
  <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-border-subtle/50 bg-bg-elevated/40 p-4 font-mono">
    <div className="flex items-center justify-center gap-4 text-xs font-semibold">
      <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-black px-3 py-1.5 text-text-high">
        <span>DOCKER</span>
      </div>
      <span className="text-primary-signal">→</span>
      <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-black px-3 py-1.5 text-text-high">
        <span>CLOUDFLARE</span>
      </div>
    </div>
    <div className="flex items-center justify-center gap-3 text-[10px]">
      {pipelineSteps.map((step, idx) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-1 text-primary-signal">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary-signal/20 text-[9px]">
              ✓
            </span>
            <span className="font-semibold">{step}</span>
          </div>
          {idx < pipelineSteps.length - 1 && <span className="text-text-dim">→</span>}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const infraTags = ['DOCKER', 'CLOUDFLARE', 'CLICKHOUSE', 'REDIS'] as const;

const InfraCard = () => (
  <BentoCard>
    <div className="flex flex-col gap-6">
      <span className="font-mono text-[9px] text-text-dim uppercase">
        [ SYS_REF: INFRA_OPS_V1.0 ]
      </span>
      <InfraPipeline />
      <div className="flex flex-col gap-2">
        <h3 className="font-clash text-2xl font-bold tracking-wide text-text-high uppercase sm:text-3xl">
          EDGE INFRA
        </h3>
        <p className="font-sans text-xs leading-relaxed text-text-muted">
          Resilient deployment pipelines and high-velocity data ingestion layers.
        </p>
      </div>
    </div>
    <div className="flex flex-wrap gap-2 pt-2">
      {infraTags.map((tag) => (
        <TechBadge key={tag} label={tag} />
      ))}
    </div>
  </BentoCard>
);

const InterfaceBlueprint = () => (
  <div className="flex w-full flex-col gap-2 rounded-xl border border-primary-signal/40 bg-black p-3.5 font-mono text-[9px] sm:w-64">
    <div className="flex items-center justify-between text-text-dim">
      <span>TRIAD DOCK BLUEPRINT V1.2</span>
      <span>•••</span>
    </div>
    <div className="relative flex h-14 w-full items-center justify-center rounded border border-border-subtle bg-bg-elevated/30">
      <div className="absolute inset-x-2 inset-y-1.5 border border-dashed border-primary-signal/30" />
      <span className="font-mono text-[8px] text-text-dim">X: 728 / Y: 48</span>
    </div>
    <div className="grid grid-cols-3 gap-1.5">
      <div className="h-5 rounded border border-border-subtle bg-bg-elevated/20" />
      <div className="h-5 rounded border border-border-subtle bg-bg-elevated/20" />
      <div className="h-5 rounded border border-border-subtle bg-bg-elevated/20" />
    </div>
    <div className="flex justify-between text-[8px] text-text-dim">
      <span>X: 40 Y: 100</span>
      <span>X: 1398 Y: 100</span>
    </div>
  </div>
);

const interfaceTags = ['NEXT.JS 15', 'REACT', 'TAILWIND CSS 4', 'FRAMER MOTION', 'GSAP'] as const;

const InterfaceCard = () => (
  <BentoCard>
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[9px] text-text-dim uppercase">
          [ SYS_REF: UI_SUBSYSTEM_V1.0 ]
        </span>
        <h3 className="font-clash text-2xl font-bold tracking-wide text-text-high uppercase sm:text-3xl">
          PIXEL-PERFECT INTERFACES
        </h3>
        <p className="max-w-md font-sans text-xs leading-relaxed text-text-muted">
          Translating complex data into intuitive, Tier-1 SaaS dashboards using modern rendering
          patterns.
        </p>
      </div>
      <InterfaceBlueprint />
    </div>
    <div className="flex flex-wrap gap-2 pt-2">
      {interfaceTags.map((tag) => (
        <TechBadge key={tag} label={tag} />
      ))}
    </div>
  </BentoCard>
);

export const ArsenalSection = () => (
  <section
    id="arsenal-matrix"
    aria-label="Technical Arsenal and Systems Telemetry"
    className="relative flex w-full flex-col gap-8 h-200"
  >
    <ArsenalHeader />
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 z-10">
      <BackendCard />
      <SecurityCard />
      <InfraCard />
      <InterfaceCard />
    </div>
    <ArsenalBackground />
  </section>
);
