'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

const CornerBrackets = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
    <div className="absolute left-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute left-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute right-0 top-0 h-6 w-1 bg-white" />
    <div className="absolute right-0 top-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 left-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 left-0 h-1 w-6 bg-white" />
    <div className="absolute bottom-0 right-0 h-6 w-1 bg-white" />
    <div className="absolute bottom-0 right-0 h-1 w-6 bg-white" />
  </div>
);

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

const StackBadge = () => {
  const t = useTranslations('aiCommit.hero');

  return (
    <StaggerItem variant="rise" className="relative z-10 flex flex-col gap-3 sm:self-end">
      <m.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: MOTION_EASE }}
        className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/95 p-4 sm:p-5 font-mono text-xs text-white shadow-[0_0_24px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-2">
          <div className="flex items-center gap-2.5">
            <StatusBeacon variant="success" size="sm" pulse />
            <span className="font-bold text-primary-signal uppercase">
              [ {t('stackAlignment')} ]
            </span>
          </div>
          <a
            href={siteConfig.projects.aiCommitGen.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-300 hover:text-white transition-colors"
          >
            [ REPO ↗ ]
          </a>
        </div>
        <div className="flex flex-col gap-1 text-xs text-zinc-300">
          <span>&gt; {t('runtime')}</span>
          <span>&gt; {t('models')}</span>
          <span>&gt; {t('cloud')}</span>
          <span>&gt; {t('bundler')}</span>
        </div>
      </m.div>
    </StaggerItem>
  );
};

export const AiCommitHero = () => {
  const t = useTranslations('aiCommit.hero');

  return (
    <section
      id="ai-commit-hero"
      aria-label="AI Commit Gen Case Study Overview"
      className="relative flex min-h-180 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <BlueprintGrid />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 z-10 hidden font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase lg:block"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">
          [ {t('projectId')} ] {'//'} [ {t('class')} ] {'//'} [ {t('spec')} ]
        </span>
      </div>

      <div className="absolute right-4 top-4 z-10 font-mono text-xs text-zinc-400 sm:right-6 sm:top-6">
        <span>[ {t('ref')} ]</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 bottom-16 z-0 hidden select-none font-clash text-[260px] font-bold leading-none text-white/5 lg:block"
      >
        [03]
      </div>

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-1 pt-8 sm:pt-16">
        <StaggerItem variant="slide" className="min-w-0">
          <h1 className="flex flex-col font-clash text-[clamp(1.4rem,5.4vw,3.5rem)] font-extrabold uppercase tracking-tight text-white leading-tight sm:text-5xl lg:text-[clamp(2.75rem,5vw,5rem)] lg:leading-none wrap-anywhere">
            <span className="drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
              <BreakableHeading text={t('titleMain')} />
            </span>
            <span className="sr-only"> </span>
            <span className="bg-linear-to-r from-blue-600 via-primary-signal to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(77,115,255,0.4)]">
              <BreakableHeading text={t('titleSub')} />
            </span>
          </h1>
        </StaggerItem>
      </Stagger>

      <div className="relative z-10 flex w-full items-center justify-center py-6 sm:py-8 lg:py-12">
        <m.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: MOTION_EASE }}
          className="relative aspect-4/3 w-full max-w-sm sm:max-w-md lg:max-w-xl p-3"
        >
          <CornerBrackets />
          <Image
            src="/images/proof-of-build/AiCommitGen.png"
            alt="AI Commit Gen Interactive Terminal Interface"
            fill
            sizes="(max-width: 768px) 380px, 600px"
            priority
            className="object-contain p-2"
          />
        </m.div>
      </div>

      <Stagger trigger="view">
        <StackBadge />
      </Stagger>
    </section>
  );
};
