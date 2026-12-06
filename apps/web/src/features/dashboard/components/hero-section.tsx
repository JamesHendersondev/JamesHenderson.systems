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
      className="flex min-w-0 flex-col gap-1.5 border-b border-white/10 pb-5 lg:hidden"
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

      <Stagger
        trigger="mount"
        className="relative z-10 flex w-full min-w-0 max-w-4xl flex-col gap-6"
      >
        <HeroMobileHeader />

        <div className="hidden lg:flex items-center gap-3 font-mono text-xs text-text-muted">
          <StatusBeacon variant="success" size="sm" pulse />
          <span className="font-bold text-white uppercase">{siteConfig.name}</span>
          <span>{'//'}</span>
          <span>{tSite('role')}</span>
          <span>{'//'}</span>
          <span className="text-primary-signal font-semibold">{siteConfig.location}</span>
        </div>

        <h1 className="flex min-w-0 max-w-full select-none flex-col items-start font-clash text-[clamp(1.3rem,5.2vw,2.5rem)] uppercase sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl leading-tight">
          <StaggerItem
            variant="slide"
            className="min-w-0 max-w-full font-extrabold text-text-high wrap-break-word"
          >
            {headline[0]}
          </StaggerItem>
          <span className="sr-only"> </span>
          <StaggerItem
            variant="slide"
            className="min-w-0 max-w-full font-extralight wrap-break-word"
          >
            <ShinyText color="#a1a1aa" shineColor="#ffffff" speed={3} delay={2.5}>
              {headline[1]}
            </ShinyText>
          </StaggerItem>
          <span className="sr-only"> </span>
          <StaggerItem
            variant="slide"
            className="min-w-0 max-w-full font-extrabold text-text-high wrap-break-word"
          >
            <HighlightText variant="underline" color="#4d73ff" delay={0.9} duration={0.9}>
              {headline[2]}
            </HighlightText>
          </StaggerItem>
        </h1>

        <StaggerItem variant="fade" className="min-w-0">
          <p className="max-w-xl font-sans text-sm leading-relaxed text-text-muted sm:text-base">
            {t('description')}
          </p>
        </StaggerItem>

        <StaggerItem variant="rise" className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/#proof-of-build"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/30 bg-black px-6 font-mono text-xs font-bold text-white uppercase tracking-wider shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-150 hover:border-white hover:bg-white/6 hover:shadow-[0_0_24px_rgba(255,255,255,0.12)] active:scale-95"
          >
            {t('ctaExplore')}
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/12 bg-black/60 px-6 font-mono text-xs font-bold text-zinc-300 uppercase tracking-wider transition-all duration-150 hover:border-white/35 hover:bg-white/5 hover:text-white active:scale-95"
          >
            {t('ctaContact')}
          </Link>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
