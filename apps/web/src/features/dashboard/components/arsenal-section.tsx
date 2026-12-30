'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

const HeaderTelemetry = () => (
  <StaggerItem
    variant="fade"
    className="flex flex-col gap-0.5 font-mono text-xs text-primary-signal sm:items-end"
  >
    <span>[ RUNTIME: CLOUDFLARE_WORKERS_V8 ]</span>
    <span>[ TYPE_SOUNDNESS: 100%_STRICT ]</span>
    <span>[ DEPLOYMENT: MULTI_REGION_ANYCAST ]</span>
  </StaggerItem>
);

const TechBadge = ({ label }: { readonly label: string }) => (
  <span className="inline-flex items-center rounded-sm border border-border-subtle bg-transparent px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-primary-signal uppercase transition-colors hover:border-primary-signal hover:text-text-high">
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

const ArsenalCard = ({
  className = '',
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}) => (
  <StaggerItem variant="rise" className={`flex min-w-0 ${className}`}>
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={4}
        color="#ffffff"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-8 p-5 sm:p-6 xl:p-8"
      >
        {children}
      </AnimatedBorder>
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
    <span className="font-mono text-xs text-text-dim uppercase">[ SYS_REF: {sysRef} ]</span>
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
    className={`flex min-w-0 flex-col justify-between gap-6 xl:flex-row xl:items-stretch xl:gap-8 ${
      stackUntilXl ? '' : 'md:flex-row md:items-stretch lg:flex-col'
    }`}
  >
    {children}
  </div>
);

const RuntimeInvariantsPanel = () => (
  <div className="flex w-full min-w-0 flex-col gap-3.5 rounded-xl border border-border-subtle/40 bg-transparent p-4 font-mono md:w-64 md:flex-none lg:w-full xl:w-64">
    <span className="text-xs font-semibold tracking-widest text-primary-signal uppercase">
      RUNTIME INVARIANTS
    </span>
    <div className="flex flex-col gap-2.5 text-xs">
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle/30 pb-2">
        <span className="text-text-muted">MEMORY CEILING</span>
        <span className="shrink-0 text-text-high font-semibold">128 MB (V8)</span>
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle/30 pb-2">
        <span className="text-text-muted">COLD STARTS</span>
        <span className="shrink-0 text-status-success font-semibold">&lt; 5 MS</span>
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle/30 pb-2">
        <span className="text-text-muted">TYPE SYSTEM</span>
        <span className="shrink-0 text-text-high font-semibold">TS 7 STRICT</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-text-muted">TOKEN SPEC</span>
        <span className="shrink-0 text-primary-signal font-semibold">PASETO v4</span>
      </div>
    </div>
  </div>
);

const backendTags = ['NODE JS', 'TYPESCRIPT', 'HONO (EDGE)', 'DRIZZLE ORM', 'POSTGRESQL'] as const;

const BackendCard = () => {
  const t = useTranslations('landing.arsenal.cards.backend');

  return (
    <ArsenalCard className="lg:flex-[1.2]">
      <CardBody>
        <CardCopy sysRef={t('sysRef')} title={t('title')} description={t('description')} />
        <RuntimeInvariantsPanel />
      </CardBody>
      <TagList tags={backendTags} />
    </ArsenalCard>
  );
};

const securityLogs = [
  { line: '1024', tag: '[AUTH]', text: 'Initializing PASETO v4 token verification engine...' },
  { line: '1025', tag: '[CRYPTO]', text: 'Asymmetric Suite: Ed25519 public-key validation' },
  { line: '1026', tag: '[SESSION]', text: 'Cookie Security: HttpOnly; SameSite=Strict' },
  { line: '1027', tag: '[ATOMIC]', text: 'HMAC-SHA256 signature verification enforced' },
  { line: '1030', tag: '[HEADERS]', text: 'Strict-Transport-Security: max-age=63072000' },
  { line: '1031', tag: '[ISOLATE]', text: 'Memory Heap Cap: 128MB per Cloudflare isolate' },
  { line: '1032', tag: '[INVARIANT]', text: 'Constant-time string comparison active' },
  { line: '1033', tag: '[TOKEN]', text: 'Deterministic fail-closed authentication armed' },
] as const;

const SecurityTerminal = () => (
  <div className="flex w-full min-w-0 flex-col gap-1.5 rounded-xl border border-border-subtle/30 bg-transparent p-4 font-mono text-xs leading-tight xl:flex-1">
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

const securityTags = ['PASETO_V4', 'ED25519', 'HMAC_SHA256', 'ARGON2ID', 'DRIZZLE'] as const;

const SecurityCard = () => {
  const t = useTranslations('landing.arsenal.cards.security');

  return (
    <ArsenalCard className="lg:flex-1">
      <CardBody stackUntilXl>
        <div className="xl:w-60 xl:flex-none">
          <CardCopy sysRef={t('sysRef')} title={t('title')} description={t('description')} />
        </div>
        <SecurityTerminal />
      </CardBody>
      <TagList tags={securityTags} />
    </ArsenalCard>
  );
};

const pipelineSteps = ['BUILD', 'TYPECHECK', 'TEST', 'DEPLOY'] as const;

const PipelineNode = ({ label }: { readonly label: string }) => (
  <div className="flex items-center justify-center rounded-lg border border-border-subtle bg-transparent px-3 py-2.5 text-center text-xs font-semibold tracking-wider text-text-high sm:px-4 sm:py-3">
    {label}
  </div>
);

const InfraPipeline = () => (
  <div className="flex w-full min-w-0 flex-col items-center gap-4 rounded-xl border border-border-subtle/30 bg-transparent p-4 font-mono md:w-64 md:flex-none lg:w-full xl:w-64">
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
      <PipelineNode label="TURBO 2" />
      <span className="text-primary-signal">→</span>
      <PipelineNode label="CLOUDFLARE" />
    </div>
    <div className="h-6 w-full max-w-56 border-x border-t border-dashed border-primary-signal/40" />
    <PipelineNode label="GITHUB ACTIONS" />
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
      {pipelineSteps.map((step, idx) => (
        <React.Fragment key={step}>
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-signal text-xs text-text-high">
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

const infraTags = ['TURBOREPO', 'CLOUDFLARE_WORKERS', 'NEON_POSTGRES', 'OPENNEXT'] as const;

const InfraCard = () => {
  const t = useTranslations('landing.arsenal.cards.infra');

  return (
    <ArsenalCard className="lg:flex-[0.85]">
      <CardBody>
        <CardCopy sysRef={t('sysRef')} title={t('title')} description={t('description')} />
        <InfraPipeline />
      </CardBody>
      <TagList tags={infraTags} />
    </ArsenalCard>
  );
};

const blockClass = 'border-border-subtle bg-transparent rounded border';

const InterfaceBlueprint = () => (
  <div className="flex w-full min-w-0 flex-col gap-2 rounded-xl border border-border-subtle/30 bg-transparent p-4 font-mono text-xs md:w-72 md:flex-none lg:w-full xl:w-72">
    <span className="text-center text-text-dim">{'WCAG 2.2 AA CALIBRATED // 4PX GRID'}</span>
    <div className="flex min-w-0 items-center gap-2">
      <span className="hidden w-12 flex-none text-text-dim xl:block">
        PAD: 16
        <br />
        GAP: 8
      </span>
      <div className="flex w-full min-w-0 flex-col gap-2 rounded border border-primary-signal/40 bg-transparent p-3">
        <div className="flex items-center justify-between text-primary-signal">
          <span>COMPONENT MATRIX</span>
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
        MAX: 1280
        <br />
        MIN: 320
      </span>
    </div>
    <span className="text-center text-text-dim">FLUID CLAMP SCALING ACTIVE</span>
  </div>
);

const interfaceTags = ['NEXT.JS 16', 'REACT 19', 'TAILWIND CSS 4', 'MOTION'] as const;

const InterfaceCard = () => {
  const t = useTranslations('landing.arsenal.cards.interfaces');

  return (
    <ArsenalCard className="lg:flex-[1.15]">
      <CardBody>
        <CardCopy sysRef={t('sysRef')} title={t('title')} description={t('description')} />
        <InterfaceBlueprint />
      </CardBody>
      <TagList tags={interfaceTags} />
    </ArsenalCard>
  );
};

export const ArsenalSection = () => {
  const t = useTranslations('landing.arsenal.header');

  return (
    <section
      id="arsenal-matrix"
      aria-label="Technical Arsenal and Systems Telemetry"
      className="relative flex w-full flex-col gap-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} status={<HeaderTelemetry />} />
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
    </section>
  );
};
