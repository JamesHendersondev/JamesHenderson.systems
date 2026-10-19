import Image from 'next/image';
import { Reveal, Stagger, StaggerItem } from '@/components/motion-primitives';
import { siteConfig } from '@/config/site';

const HeroBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden rounded-2xl bg-black"
    >
      <Image
        src="/hero-circuit-bg.webp"
        alt=""
        fill
        priority
        sizes="(min-width: 1360px) 1360px, 100vw"
        className="object-cover object-center opacity-40 contrast-125 brightness-75"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[60px_60px] sm:bg-size-[80px_80px]" />
      <div className="absolute left-95 top-85 h-48 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-signal/5 blur-[60px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.95)_75%,#000000_100%)]" />
      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/40" />
      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
    </div>
  );
};

const HeroCornerTelemetry = () => {
  return (
    <>
      <Reveal
        decorative
        y={0}
        delay={0.15}
        className="absolute left-4 top-4 font-mono text-[8px] text-text-dim sm:left-6 sm:top-6 sm:text-[9px]"
      >
        [SYS_REF: {siteConfig.systemMetadata.sysRef}]
      </Reveal>
      <Reveal
        decorative
        y={0}
        delay={0.2}
        className="absolute right-4 top-4 flex flex-col items-end gap-0.5 font-mono text-[8px] text-primary-signal sm:right-6 sm:top-6 sm:gap-1 sm:text-[9px]"
      >
        <span>[SYS_LOAD: {siteConfig.systemMetadata.sysLoad}]</span>
        <span>[BUFFER: {siteConfig.systemMetadata.buffer}]</span>
        <span>[ENCRYPTION: {siteConfig.systemMetadata.encryption}]</span>
      </Reveal>
      <Reveal
        decorative
        y={0}
        delay={0.25}
        className="absolute bottom-4 right-4 hidden font-mono text-[9px] text-text-dim sm:right-6 lg:block"
      >
        [LATENCY: {siteConfig.systemMetadata.latency} {'//'} SCALE:{' '}
        {siteConfig.systemMetadata.scale}]
      </Reveal>
    </>
  );
};

const HeroRuler = () => {
  const ticks = ['000', '080', '160', '240', '320', '400', '480', '560', '640', '720', '800'];

  return (
    <Reveal
      decorative
      y={0}
      delay={0.2}
      className="absolute bottom-0 left-52 top-0 hidden w-8 flex-col justify-between border-l border-border-subtle lg:flex"
    >
      <div className="absolute -left-1 top-40 flex items-center gap-1.5 font-mono text-[8px] text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-primary-signal shadow-[0_0_8px_2px_rgba(46,91,255,0.7)]" />
        <span className="whitespace-nowrap">[V_ALIGN: 01]</span>
      </div>
      {ticks.map((tick) => (
        <div
          key={tick}
          className={`flex items-center gap-1.5 font-mono text-[8px] ${
            tick === '000' || tick === '800' ? 'opacity-0' : 'text-text-dim'
          }`}
        >
          <span className="-ml-1 h-px w-2 bg-primary-signal/70" />
          <span>{tick}</span>
        </div>
      ))}
    </Reveal>
  );
};

const HeroLeftGutter = () => {
  return (
    <Reveal
      decorative
      y={0}
      delay={0.15}
      className="absolute bottom-0 left-6 top-0 hidden w-96 select-none lg:flex"
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2">
        <div className="rotate-180 font-mono text-[8px] tracking-widest text-text-dim uppercase [writing-mode:vertical-rl]">
          INITIALIZING_SYSTEM_CORE {'//'} STATUS: STABLE {'//'} LOC: {siteConfig.coordinates}
        </div>
      </div>
      <div className="absolute left-12 top-4/12 -translate-y-1/2">
        <div className="flex items-center gap-0">
          <span className="rotate-180 font-clash text-3xl font-bold tracking-wider text-text-high uppercase [writing-mode:vertical-rl]">
            {siteConfig.name}
          </span>
          <span className="rotate-180 font-mono text-sm font-medium tracking-widest text-text-muted uppercase [writing-mode:vertical-rl]">
            {siteConfig.role}
          </span>
        </div>
      </div>
      <div className="absolute bottom-8 left-12 flex rotate-180 flex-col gap-1 font-mono text-[10px] tracking-wider text-text-muted uppercase [writing-mode:vertical-rl]">
        <span>INITIALIZING_SYSTEM_CORE...</span>
        <span>ARCHITECTURE: DISTRIBUTED_EDGE</span>
        <span>STATUS: HIGH_VELOCITY_EXECUTION</span>
        <span>MISSION: BUILDING_BULLETPROOF_BACKENDS</span>
      </div>
    </Reveal>
  );
};

const HeroMobileMeta = () => {
  return (
    <StaggerItem
      variant="fade"
      className="flex flex-col gap-2 border-b border-border-subtle pb-4 font-mono text-[10px] lg:hidden"
    >
      <div className="flex items-center justify-between">
        <span className="font-clash text-sm font-bold tracking-wider text-text-high">
          {siteConfig.name}
        </span>
        <span className="text-primary-signal">[{siteConfig.systemMetadata.buffer}]</span>
      </div>
      <div className="flex items-center justify-between text-[9px] text-text-dim">
        <span>ARCH: DISTRIBUTED_EDGE</span>
        <span>LOC: {siteConfig.coordinates}</span>
      </div>
    </StaggerItem>
  );
};

const HeroHeadline = () => {
  return (
    <div className="flex select-none flex-col items-start font-clash text-[clamp(1.15rem,5.2vw,1.65rem)] uppercase sm:text-2xl md:text-3xl lg:text-5xl">
      <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
        SYSTEMS THAT SCALE
      </StaggerItem>
      <StaggerItem variant="slide" className="whitespace-nowrap font-extralight text-text-high">
        INTERFACES THAT FEEL
      </StaggerItem>
      <div className="relative">
        <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
          INEVITABLE
        </StaggerItem>
        <StaggerItem variant="grow" className="absolute bottom-0 left-0 h-0.5 w-full origin-left">
          <div className="absolute inset-0 bg-primary-signal shadow-[0_0_8px_2px_rgba(46,91,255,0.7)]" />
          <div className="absolute inset-0 bg-primary-signal blur-xs" />
        </StaggerItem>
      </div>
    </div>
  );
};

const HeroDescription = () => {
  return (
    <StaggerItem variant="fade">
      <p className="max-w-md font-sans text-xs leading-relaxed text-text-muted sm:text-sm md:max-w-lg">
        Engineering high-performance systems through high-velocity backends and high-fidelity
        interfaces. Building the technical substrate of the 2026 web. Focused on execution,
        performance, and bulletproof reliability.
      </p>
    </StaggerItem>
  );
};

export const HeroSection = () => {
  return (
    <section
      id="biometric-overview"
      aria-label="Biometric Overview and Engineering Thesis"
      className="relative mx-auto flex min-h-110 w-full max-w-340 flex-col justify-center overflow-hidden rounded-2xl border border-border-default bg-black p-5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] sm:p-8 lg:h-180 lg:p-0"
    >
      <HeroBackground />
      <HeroCornerTelemetry />
      <HeroLeftGutter />
      <HeroRuler />
      <Stagger
        trigger="mount"
        className="relative z-10 flex flex-col gap-4 pt-8 sm:gap-6 sm:pt-10 lg:absolute lg:left-64 lg:top-44 lg:pt-0"
      >
        <HeroMobileMeta />
        <div className="flex flex-col items-start gap-5 md:gap-6 lg:gap-14">
          <HeroHeadline />
          <HeroDescription />
        </div>
      </Stagger>
    </section>
  );
};
