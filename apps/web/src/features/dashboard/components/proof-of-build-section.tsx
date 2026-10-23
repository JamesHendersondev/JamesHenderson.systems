'use client';

import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';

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

export const ProofOfBuildSection = () => (
  <section
    id="proof-of-build"
    aria-label="Proof of Build Project Showcase"
    className="relative flex w-full flex-col gap-10"
  >
    <Stagger trigger="view" className="flex flex-col gap-10">
      <ProofOfBuildHeader />
    </Stagger>
  </section>
);
