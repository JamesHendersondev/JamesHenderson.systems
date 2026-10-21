'use client';

import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import { Reveal, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { CharacterMorph, HighlightText, ShinyText } from '@/components/ui/text-effects';
import { siteConfig } from '@/config/site';

const NAME_MORPH_TEXTS = [siteConfig.name];

const HeroBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden rounded-2xl bg-black"
    >
      <Image
        src="/images/hero-circuit-bg.webp"
        alt=""
        fill
        priority
        sizes="(min-width: 1360px) 1360px, 100vw"
        className="object-cover object-center opacity-40 contrast-125 brightness-75"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.95)_75%,#000000_100%)]" />
      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/40" />
    </div>
  );
};

const StatusDot = () => {
  const reduceMotion = useReducedMotion();
  return (
    <m.span
      aria-hidden="true"
      className="inline-block h-1.5 w-1.5 rounded-full bg-primary-signal shadow-[0_0_8px_2px_rgba(46,91,255,0.7)]"
      animate={reduceMotion ? undefined : { opacity: [1, 0.25, 1], scale: [1, 0.8, 1] }}
      transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
    />
  );
};

const HeroCornerTelemetry = () => {
  return (
    <>
      <Reveal
        decorative
        y={0}
        delay={0.35}
        className="absolute left-4 top-4 font-mono text-[8px] text-text-dim sm:left-6 sm:top-6 sm:text-[9px]"
      >
        [SYS_REF: {siteConfig.systemMetadata.sysRef}]
      </Reveal>
      <Reveal
        decorative
        y={0}
        delay={0.45}
        className="absolute right-4 top-4 flex flex-col items-end gap-0.5 font-mono text-[8px] text-primary-signal sm:right-6 sm:top-6 sm:gap-1 sm:text-[9px]"
      >
        <span className="flex items-center gap-1.5">
          <StatusDot />
          [SYS_LOAD: {siteConfig.systemMetadata.sysLoad}]
        </span>
        <span>[BUFFER: {siteConfig.systemMetadata.buffer}]</span>
        <span className="hidden sm:inline">
          [ENCRYPTION: {siteConfig.systemMetadata.encryption}]
        </span>
      </Reveal>
      <Reveal
        decorative
        y={0}
        delay={0.55}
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
      delay={0.4}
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
      delay={0.35}
      className="absolute bottom-0 left-6 top-0 hidden w-96 select-none lg:flex"
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2">
        <div className="rotate-180 font-mono text-[8px] tracking-widest text-text-dim uppercase [writing-mode:vertical-rl]">
          INITIALIZING_SYSTEM_CORE {'//'} STATUS: STABLE {'//'} LOC: {siteConfig.coordinates}
        </div>
      </div>
      <div className="absolute left-12 top-4/12 -translate-y-1/2">
        <div className="flex items-center gap-0">
          <CharacterMorph
            texts={NAME_MORPH_TEXTS}
            glass
            className="rotate-180 font-clash text-3xl font-bold tracking-wider uppercase [writing-mode:vertical-rl]"
          />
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

const HeroMobileHeader = () => {
  return (
    <StaggerItem
      variant="fade"
      className="flex flex-col gap-1.5 border-b border-white/10 pb-5 lg:hidden"
    >
      <CharacterMorph
        texts={NAME_MORPH_TEXTS}
        charDuration={0.4}
        glass
        className="font-clash text-xl font-semibold tracking-[0.12em] uppercase sm:text-2xl"
      />
      <span className="font-mono text-[10px] font-medium tracking-[0.24em] text-text-muted uppercase sm:text-xs">
        {siteConfig.role}
      </span>
    </StaggerItem>
  );
};

const HeroHeadline = () => {
  return (
    <div className="flex select-none flex-col items-start font-clash text-[clamp(1.1rem,5.8vw,1.75rem)] uppercase sm:text-2xl md:text-3xl lg:text-5xl">
      <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
        SYSTEMS THAT SCALE
      </StaggerItem>
      <StaggerItem variant="slide" className="whitespace-nowrap font-extralight">
        <ShinyText color="#9a9aa5" shineColor="#ffffff" speed={3} delay={2.5}>
          INTERFACES THAT FEEL
        </ShinyText>
      </StaggerItem>
      <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
        <HighlightText variant="underline" color={'#2E5BFF'} delay={0.9} duration={0.9}>
          INEVITABLE
        </HighlightText>
      </StaggerItem>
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
      className="relative mx-auto flex min-h-110 w-full max-w-340 flex-col justify-center overflow-hidden rounded-2xl bg-black px-5 pb-8 pt-14 shadow-[0_8px_32px_rgba(0,0,0,0.8)] sm:px-8 sm:pt-14 lg:h-180 lg:p-0"
    >
      <HeroBackground />
      <HeroCornerTelemetry />
      <HeroLeftGutter />
      <HeroRuler />
      <Stagger
        trigger="mount"
        className="relative z-10 flex flex-col gap-4 sm:gap-6 lg:absolute lg:left-64 lg:top-44"
      >
        <div style={{ transitionDelay: '250ms' }}>
          <HeroMobileHeader />
          <div className="flex flex-col items-start gap-5 pt-6 md:gap-6 lg:gap-14 lg:pt-0">
            <HeroHeadline />
            <HeroDescription />
          </div>
        </div>
      </Stagger>
    </section>
  );
};
