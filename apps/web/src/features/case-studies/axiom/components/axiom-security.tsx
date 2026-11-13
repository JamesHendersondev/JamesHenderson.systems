'use client';

import { useTranslations } from 'next-intl';

const DependencyCruiserCard = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute right-4 top-4 z-0 hidden w-full max-w-2xl select-none rotate-3 rounded-2xl border border-white/5 bg-zinc-950/80 p-6 font-mono text-[10px] leading-relaxed text-zinc-500 shadow-2xl backdrop-blur-sm lg:block"
  >
    <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-2 text-zinc-600">
      <span className="text-primary-signal">dependency-cruiser.js</span>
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
  </div>
);

export const AxiomSecuritySection = () => {
  const t = useTranslations('axiom.security');

  return (
    <section
      id="axiom-security"
      aria-label="Axiom Cryptographic Security Boundary"
      className="relative flex w-full flex-col gap-12 pt-8"
    >
      <div className="relative mx-auto flex min-h-[580px] w-full max-w-6xl items-center justify-start overflow-hidden rounded-3xl p-4 sm:p-8">
        <DependencyCruiserCard />
      </div>

      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(46,91,255,0.6)_30%,rgba(46,91,255,0.6)_70%,transparent)] shadow-[0_0_12px_rgba(46,91,255,0.4)]" />
        <span className="absolute bg-black px-4 font-mono text-xs font-semibold tracking-wider text-primary-signal uppercase">
          [ {t('boundaryTag')} ]
        </span>
      </div>
    </section>
  );
};
