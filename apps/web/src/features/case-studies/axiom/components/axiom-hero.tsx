import * as React from 'react';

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
          [ PROJECT_ID: AXIOM_CORE ]{' '}
          {/* [ CLASS: IDaaS_EDGE_NATIVE ] // [ AUTH_LEVEL: HIGH_PRIVILEGE */}]
        </span>
      </div>

      <div className="absolute right-6 top-6 font-mono text-[10px] text-zinc-600 sm:text-xs">
        <span>[ REF: 1440_960_AXIOM_V1 ]</span>
      </div>

      <div className="relative z-10 flex flex-col gap-2 pt-12 sm:pt-16">
        <h1 className="font-clash text-5xl font-extrabold uppercase tracking-tight text-white sm:text-7xl lg:text-[110px] lg:leading-[105px]">
          AXIOM_CORE
          <br />
          <span className="text-zinc-500">MISSION_BRIEF</span>
        </h1>
      </div>
    </section>
  );
};
