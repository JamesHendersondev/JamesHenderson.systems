'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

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

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

const StackAlignmentBadge = () => {
  const t = useTranslations('axiom.hero');

  return (
    <StaggerItem variant="rise" className="relative z-10 flex flex-col gap-3 sm:self-end">
      <m.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: MOTION_EASE }}
        className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-5 font-mono text-xs text-white shadow-[0_0_24px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-2">
          <div className="flex items-center gap-2">
            <StatusBeacon variant="success" size="sm" pulse />
            <span className="font-bold text-primary-signal uppercase">
              [ {t('stackAlignment')} ]
            </span>
          </div>
          <a
            href={siteConfig.projects.axiomAuth.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-zinc-400 hover:text-white transition-colors"
          >
            [ REPO ↗ ]
          </a>
        </div>
        <div className="flex flex-col gap-1 text-[11px] text-zinc-400">
          <span>&gt; {t('runtime')}</span>
          <span>&gt; {t('security')}</span>
          <span>&gt; {t('db')}</span>
          <span>&gt; {t('analytics')}</span>
        </div>
      </m.div>
    </StaggerItem>
  );
};

export const AxiomHero = () => {
  const t = useTranslations('axiom.hero');

  return (
    <section
      id="axiom-hero"
      aria-label="Axiom Core Mission Brief Hero"
      className="relative flex min-h-180 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 z-10 hidden font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase lg:block"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">
          [ {t('projectId')} ] {'//'} [ {t('class')} ] {'//'} [ {t('authLevel')} ]
        </span>
      </div>

      <div className="absolute right-4 top-4 z-10 font-mono text-[10px] text-zinc-600 sm:right-6 sm:top-6 sm:text-xs">
        <span>[ {t('ref')} ]</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-1/3 z-0 hidden select-none font-mono text-[11px] leading-5 text-white/30 blur-[0.4px] lg:block"
      >
        <pre className="font-mono">
          {`/**
 * PROJECT_AXIOM // CORE_DATABASE_SCHEMA
 * ARCHITECTURE: RELATIONAL_MULTI_TENANT
 * ORM: DRIZZLE_V0.45.1
 */

export * from './agents';
export * from './auth';
export * from './enums';
export * from './exports';
export * from './organizations';
export * from './outbox';
export * from './relations';
export * from './tenants';
export * from './users';
export * from './webhooks';

// SYSTEM_INTEGRITY_CHECK: PASSED
// DATA_PLANE_ISOLATION: ENFORCED
// [ 06/15/2026 17:13:04 ]`}
        </pre>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 bottom-16 z-0 hidden select-none font-clash text-[260px] font-bold leading-none text-white/10 lg:block"
      >
        [01]
      </div>

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-1 pt-8 sm:pt-16">
        <StaggerItem variant="slide">
          <h1 className="flex flex-col font-clash text-[clamp(2.1rem,9vw,3.5rem)] font-extrabold uppercase tracking-tight text-white leading-tight sm:text-7xl lg:text-[110px] lg:leading-none wrap-anywhere">
            <span className="drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
              {t('titleMain')}
            </span>
            <span className="bg-linear-to-r from-blue-700 via-primary-signal to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(46,91,255,0.4)]">
              {t('titleSub')}
            </span>
          </h1>
        </StaggerItem>
      </Stagger>

      <div className="relative z-10 flex w-full items-center justify-center py-6 sm:py-8 lg:py-12">
        <m.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
          className="relative aspect-square w-64 p-3 sm:w-88 lg:w-96"
        >
          <CornerBrackets />
          <Image
            src="/images/case-studies/axiom/axiom-node-cube.png"
            alt="Axiom Node v1.0 Cryptographic Edge Hardware Isolate"
            fill
            sizes="(max-width: 768px) 256px, 384px"
            priority
            className="object-contain p-2"
          />
        </m.div>
      </div>

      <Stagger trigger="view">
        <StackAlignmentBadge />
      </Stagger>
    </section>
  );
};
