import Image from 'next/image';
import type * as React from 'react';

const HeroBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
    >
      <Image
        src="/hero-circuit-bg.webp"
        alt="Hardware substrate"
        fill
        priority
        className="object-cover object-center opacity-30 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,12,0.8)_60%,#0A0A0C_100%)]" />
      <div className="absolute left-[35%] top-[40%] h-48 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-signal/15 blur-[90px]" />
    </div>
  );
};

const HeroCornerTags = () => {
  return (
    <>
      <span className="absolute left-4 top-4 font-mono text-[9px] text-text-dim sm:left-6 sm:top-6">
        [SYS_REF: 1360_800_V1]
      </span>
      <div className="absolute right-4 top-4 flex flex-col items-end gap-1 font-mono text-[9px] text-primary-signal sm:right-6 sm:top-6">
        <span>[SYS_LOAD: 0.004%]</span>
        <span>[BUFFER: STABLE]</span>
        <span>[ENCRYPTION: PASETO_V4]</span>
      </div>
      <span className="absolute bottom-4 right-4 hidden font-mono text-[9px] text-text-dim lg:block">
        [LATENCY: 0.004MS {/* SCALE: 1.0] */}
      </span>
    </>
  );
};

const HeroRuler = () => {
  const ticks = ['080', '160', '240', '320', '400', '480', '560', '640', '720'];
  return (
    <div
      className="absolute left-44 top-20 hidden flex-col items-start gap-12 lg:flex"
      aria-hidden="true"
    >
      <div className="absolute -left-1 top-24 flex items-center gap-2 font-mono text-[8px] text-text-dim">
        <span className="h-1.5 w-1.5 rounded-full bg-primary-signal shadow-[0_0_6px_2px_rgba(46,91,255,0.6)]" />
        <span>[V_ALIGN: 01]</span>
      </div>
      {ticks.map((tick) => (
        <div key={tick} className="flex items-center gap-2 font-mono text-[8px] text-text-dim">
          <span className="h-px w-2 bg-primary-signal/70" />
          <span>{tick}</span>
        </div>
      ))}
    </div>
  );
};

export const HeroSection = () => {
  return (
    <>
      <HeroRuler />
      <HeroCornerTags />
      {/* <HeroBackground /> */}
    </>
  );
};
