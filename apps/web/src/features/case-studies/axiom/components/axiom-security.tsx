'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

const DependencyCruiserCard = () => (
  <m.div
    whileHover={{ rotate: 1, scale: 1.01 }}
    transition={{ duration: 0.2, ease: MOTION_EASE }}
    aria-hidden="true"
    className="pointer-events-none absolute right-4 top-4 z-0 hidden w-full max-w-2xl select-none rotate-3 rounded-2xl border border-white/5 bg-zinc-950/80 p-6 font-mono text-[10px] leading-relaxed text-zinc-500 shadow-2xl backdrop-blur-sm lg:block"
  >
    <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-2 text-zinc-600">
      <span className="text-primary-signal font-semibold">dependency-cruiser.js</span>
      <span>[ SEVERITY: ERROR ]</span>
    </div>
    <pre className="font-mono text-[11px] leading-5 text-zinc-400">
      {`// RULE 1: Edge Runtime Isolation (The "V8 Isolate" Wall)
{
  name: 'no-node-core-in-edge',
  comment: 'Cloudflare Edge cannot use Node.js built-ins (fs, net, os)',
  severity: 'error',
  from: { path: '^apps/api' },
  to: { dependencyTypes: ['core'], pathNot: ['^node:crypto'] }
}

// RULE 3: Strict Layering (The "Gravity" Law)
{
  name: 'no-upstream-imports',
  comment: 'Shared packages cannot import from apps',
  severity: 'error',
  from: { path: '^packages/' },
  to: { path: '^apps/' }
}

// [ ENFORCING ARCHITECTURE GATES: PASS ]`}
    </pre>
  </m.div>
);

const TokenServiceCard = () => (
  <StaggerItem variant="rise" className="relative z-10 w-full max-w-xl">
    <m.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="w-full rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-7 font-mono text-xs shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-semibold text-primary-signal">token.service.ts</span>
        <span className="text-[10px] text-zinc-500">[ ED25519_PUBLIC ]</span>
      </div>

      <pre className="overflow-x-auto text-[11px] leading-relaxed text-zinc-300">
        <span className="text-zinc-500">
          {`/**
 * AXIOM_CRYPTO_CORE // TOKEN_VERIFICATION
 * PROTOCOL: PASETO_V4_PUBLIC (Ed25519)
 */`}
        </span>
        {'\n'}
        <span className="text-primary-signal">async verifyToken</span>
        {'(token: string): '}
        <span className="text-sky-400">{'Promise<UserPayload>'}</span>
        {" {\n  const parts = token.split('.');\n"}
        {'  if (parts.length !== 4) {\n    '}
        <span className="text-status-error">
          {"throw new BaseError('Invalid Token Structure');"}
        </span>
        {'\n  }\n\n  const footer = parts[3];\n  const decoded = '}
        <span className="text-primary-signal">new TextDecoder</span>
        {
          '().decode(base64url.decode(footer));\n  const parsed = JSON.parse(decoded);\n\n  const payload = await '
        }
        <span className="text-sky-400">V4.verify</span>
        {
          '(token, publicKey, {\n    issuer: this.issuer,\n    audience: this.audience,\n    clockTolerance: '
        }
        <span className="text-status-success">"'1m'"</span>
        {',\n  });\n  return payload as UserPayload;\n}'}
      </pre>
    </m.div>
  </StaggerItem>
);

const FloatingAuditBadge = () => {
  const t = useTranslations('axiom.security');
  const lines = t.raw('auditLines') as readonly string[];

  return (
    <StaggerItem
      variant="fade"
      className="relative z-20 -mt-4 sm:-mt-6 lg:absolute lg:right-48 lg:top-12 lg:mt-0"
    >
      <m.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2, ease: MOTION_EASE }}
        className="rounded-xl border border-white/10 bg-black/90 p-4 font-mono text-xs text-white shadow-[0_0_24px_rgba(0,0,0,0.9)] backdrop-blur-md"
      >
        <div className="mb-2 font-bold text-primary-signal uppercase">[ {t('auditTitle')} ]</div>
        <div className="flex flex-col gap-1 text-[11px] text-zinc-300">
          {lines.map((line) => (
            <span key={line}>&gt; {line}</span>
          ))}
        </div>
      </m.div>
    </StaggerItem>
  );
};

export const AxiomSecuritySection = () => {
  const t = useTranslations('axiom.security');

  return (
    <section
      id="axiom-security"
      aria-label="Axiom Cryptographic Security Boundary"
      className="relative flex w-full flex-col gap-8 sm:gap-12 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="relative mx-auto flex min-h-120 sm:min-h-145 w-full max-w-6xl flex-col items-start justify-center rounded-3xl p-3 sm:p-8 lg:flex-row lg:items-center lg:justify-start">
          <DependencyCruiserCard />
          <TokenServiceCard />
          <FloatingAuditBadge />
        </div>

        <div className="relative flex items-center justify-center pt-4">
          <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(46,91,255,0.6)_30%,rgba(46,91,255,0.6)_70%,transparent)] shadow-[0_0_12px_rgba(46,91,255,0.4)]" />
          <span className="absolute bg-black px-3 sm:px-4 text-center font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-primary-signal uppercase max-w-[90%] break-words">
            [ {t('boundaryTag')} ]
          </span>
        </div>
      </Stagger>
    </section>
  );
};
