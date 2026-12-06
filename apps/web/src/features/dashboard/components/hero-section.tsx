'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { CharacterMorph, HighlightText, ShinyText, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

const NAME_MORPH_TEXTS = [siteConfig.name];

const HeroBackground = () => (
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
      className="object-cover object-center opacity-30 contrast-125 brightness-75"
    />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.95)_75%,#000000_100%)]" />
    <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/40" />
  </div>
);

const HeroMobileHeader = () => {
  const tSite = useTranslations('site');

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
      <span className="font-mono text-xs font-medium tracking-[0.2em] text-text-muted uppercase">
        {tSite('role')}
      </span>
    </StaggerItem>
  );
};

export const HeroSection = () => {
  const t = useTranslations('landing.hero');
  const tSite = useTranslations('site');
  const headline = t.raw('headline') as readonly string[];

  return (
    <section
      id="biometric-overview"
      aria-label="Systems Engineering Overview"
      className="relative mx-auto flex min-h-120 w-full max-w-340 flex-col justify-center overflow-hidden rounded-2xl bg-black px-5 py-12 shadow-[0_8px_32px_rgba(0,0,0,0.8)] sm:px-8 sm:py-16 lg:h-170 lg:px-16"
    >
      <HeroBackground />

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-6 max-w-3xl">
        <HeroMobileHeader />

        <div className="hidden lg:flex items-center gap-3 font-mono text-xs text-text-muted">
          <StatusBeacon variant="success" size="sm" pulse />
          <span className="font-bold text-white uppercase">{siteConfig.name}</span>
          <span>{'//'}</span>
          <span>{tSite('role')}</span>
          <span>{'//'}</span>
          <span className="text-primary-signal font-semibold">{siteConfig.location}</span>
        </div>

        <h1 className="flex select-none flex-col items-start font-clash text-[clamp(1.4rem,6vw,2.5rem)] uppercase sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
          <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
            {headline[0]}
          </StaggerItem>
          <span className="sr-only"> </span>
          <StaggerItem variant="slide" className="whitespace-nowrap font-extralight">
            <ShinyText color="#9a9aa5" shineColor="#ffffff" speed={3} delay={2.5}>
              {headline[1]}
            </ShinyText>
          </StaggerItem>
          <span className="sr-only"> </span>
          <StaggerItem variant="slide" className="whitespace-nowrap font-extrabold text-text-high">
            <HighlightText variant="underline" color="#4d73ff" delay={0.9} duration={0.9}>
              {headline[2]}
            </HighlightText>
          </StaggerItem>
        </h1>

        <StaggerItem variant="fade">
          <p className="max-w-xl font-sans text-sm leading-relaxed text-text-muted sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>

        <StaggerItem variant="rise" className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/#proof-of-build"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary-signal px-6 font-mono text-xs font-bold text-white uppercase tracking-wider transition-all duration-150 hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(77,115,255,0.4)] active:scale-95"
          >
            [ EXPLORE BUILDS ]
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider transition-all duration-150 hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-95"
          >
            [ GET IN TOUCH ]
          </Link>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
