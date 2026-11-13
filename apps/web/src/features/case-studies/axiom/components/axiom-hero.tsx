import Image from 'next/image';
import * as React from 'react';
import { StatusBeacon } from '@/components/ui';

const CornerBrackets = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
    <div className="absolute left-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute left-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute right-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute right-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 left-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 left-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 right-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 right-0 h-1 w-6 bg-white" />
  </div>
);

// ── NEW IN THIS CHUNK ──────────────────────────────
const StackAlignmentBadge = () => (
  <div className="relative z-10 flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-5 font-mono text-xs text-white shadow-[0_0_24px_rgba(0,0,0,0.8)] sm:self-end">
    <div className="flex items-center gap-2 border-b border-white/5 pb-2">
      <StatusBeacon variant="success" size="sm" pulse />
      <span className="font-bold text-primary-signal uppercase">[ STACK_ALIGNMENT ]</span>
    </div>
    <div className="flex flex-col gap-1 text-[11px] text-zinc-400">
      <span>&gt; RUNTIME: HONO_EDGE</span>
      <span>&gt; SECURITY: PASETO_V4_ED25519</span>
      <span>&gt; DB: POSTGRES_NEON</span>
      <span>&gt; ANALYTICS: CLICKHOUSE_COLUMNAR</span>
    </div>
  </div>
);
// ── END NEW IN THIS CHUNK ──────────────────────────

export const AxiomHero = () => {
  return (
    <section
      id="axiom-hero"
      aria-label="Axiom Core Mission Brief Hero"
      className="relative flex min-h-[880px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 hidden font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase lg:block"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">
          {
            '[ PROJECT_ID: AXIOM_CORE ] // [ CLASS: IDaaS_EDGE_NATIVE ] // [ AUTH_LEVEL: HIGH_PRIVILEGE ]'
          }
        </span>
      </div>

      <div className="absolute right-6 top-6 font-mono text-[10px] text-zinc-600 sm:text-xs">
        <span>[ REF: 1440_960_AXIOM_V1 ]</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-1/3 z-0 hidden select-none font-mono text-[11px] leading-5 text-white/40 blur-[0.6px] lg:block"
      >
        <pre className="font-mono">
          {`/**
 * PROJECT_AXIOM // CORE_DATABASE_SCHEMA
 * ARCHITECTURE: RELATIONAL_MULTI_TENANT
 * ORM: DRIZZLE_V0.45.1
 */

export * from './agents';
export * from './auth';
export * from './organizations';
export * from './outbox';
export * from './tenants';

// SYSTEM_INTEGRITY_CHECK: PASSED
// DATA_PLANE_ISOLATION: ENFORCED
// [ 06/15/2026 17:13:04 ]`}
        </pre>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-24 bottom-24 z-0 hidden select-none font-clash text-[220px] font-bold leading-none text-white/5 lg:block"
      >
        [01]
      </div>

      <div className="relative z-10 flex flex-col gap-2 pt-12 sm:pt-16">
        <h1 className="font-clash text-5xl font-extrabold uppercase tracking-tight text-white sm:text-7xl lg:text-[110px] lg:leading-[105px]">
          AXIOM_CORE
          <br />
          <span className="text-zinc-500">MISSION_BRIEF</span>
        </h1>
      </div>

      <div className="relative z-10 flex w-full items-center justify-center py-8 lg:py-12">
        <div className="relative aspect-square w-72 p-4 sm:w-88 lg:w-96">
          <CornerBrackets />
          <Image
            src="/images/case-studies/axiom/axiom-node-cube.png"
            alt="Axiom Node v1.0 Cryptographic Edge Hardware Isolate"
            fill
            sizes="(max-width: 768px) 288px, 384px"
            priority
            className="object-contain p-2"
          />
        </div>
      </div>

      <StackAlignmentBadge />
    </section>
  );
};
