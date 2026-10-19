import Image from 'next/image';

const HeroRuler = () => {
  const ticks = ['000', '080', '160', '240', '320', '400', '480', '560', '640', '720', '800'];
  return (
    <div
      className="absolute left-52 top-0 bottom-0 hidden w-8 flex-col justify-between border-l border-text-muted/80 lg:flex"
      aria-hidden="true"
    >
      <div className="absolute -left-1 top-40 flex items-center gap-1.5 font-mono text-[8px] text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-primary-signal shadow-[0_0_8px_2px_rgba(46,91,255,0.7)]" />
        <span className="text-nowrap">[V_ALIGN: 01]</span>
      </div>
      {ticks.map((t) => {
        const isEdge = t === '000' || t === '800';

        return (
          <div
            key={t}
            className={`flex items-center gap-1.5 font-mono text-[8px] ${isEdge ? 'opacity-0' : 'text-zinc-600'}`}
          >
            <span className="-ml-1 h-px w-2 bg-primary-signal/70" />
            <span>{t}</span>
          </div>
        );
      })}
    </div>
  );
};

const HeroMobileMeta = () => {
  return (
    <div className="flex flex-col gap-1.5 border-b border-zinc-800/80 pb-3 font-mono text-[10px] text-zinc-500 lg:hidden">
      <div className="flex items-center justify-between">
        <span className="text-white font-bold tracking-wider">JAMES ARMSTRONG</span>
        <span className="text-blue-500">[STATUS: STABLE]</span>
      </div>
      <div className="flex items-center justify-between text-[9px] text-zinc-600">
        <span>ARCH: DISTRIBUTED_EDGE</span>
        <span>LOC: 51.5074° N</span>
      </div>
    </div>
  );
};

const HeroHeadline = () => {
  return (
    <div className="flex flex-col items-start select-none font-clash uppercase text-2xl md:text-3xl lg:text-5xl">
      <span className="font-extrabold text-white">SYSTEMS THAT SCALE</span>
      <span className="font-extralight text-white">INTERFACES THAT FEEL</span>
      <div className="relative">
        <span className="font-extrabold text-white">INEVITABLE</span>
        <div className="absolute mt-3.5 h-0.5 w-full bottom-0 left-0">
          <div className="absolute inset-0 bg-primary-signal shadow-[0_0_8px_2px_var(--color-primary-signal)]" />
          <div className="absolute inset-0 bg-primary-signal blur-xs" />
        </div>
      </div>
    </div>
  );
};

const HeroDescription = () => {
  return (
    <p className="max-w-md font-sans text-xs text-text-muted leading-relaxed sm:text-sm md:max-w-lg md:text-base">
      Engineering high-performance systems through high-velocity backends and high-fidelity
      interfaces. Building the technical substrate of the 2026 web. Focused on execution,
      performance, and bulletproof reliability.
    </p>
  );
};

export const HeroSection = () => {
  return (
    <section
      id="biometric-overview"
      aria-label="Biometric Overview and Engineering Thesis"
      className="relative mx-auto flex w-full max-w-340 flex-col justify-center overflow-hidden rounded-2xl border border-zinc-900 bg-black p-5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] sm:p-8 lg:h-160 lg:p-0"
    >
      {/* <HeroBackground /> */}
      {/* <HeroCornerTelemetry /> */}
      {/* <HeroLeftGutter /> */}
      <HeroRuler />
      <div className="relative z-10 flex flex-col gap-4 pt-8 sm:gap-6 sm:pt-10 lg:absolute lg:left-64 lg:top-44 lg:pt-0">
        <HeroMobileMeta />
        <HeroHeadline />
        <HeroDescription />
      </div>
    </section>
  );
};
