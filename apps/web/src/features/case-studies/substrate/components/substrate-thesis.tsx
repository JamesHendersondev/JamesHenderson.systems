'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui';

const MigrationFlow = () => {
  const t = useTranslations('substrate.thesis.migration');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/80 p-5 font-mono text-xs sm:p-8">
      <div className="flex w-full flex-col items-center rounded-xl border border-white/10 bg-white/2 p-3.5 sm:p-4 text-center">
        <span className="text-xs text-zinc-400 uppercase">{t('template.tag')}</span>
        <span className="font-bold text-zinc-300">{t('template.stack')}</span>
      </div>

      <div className="flex flex-col items-center gap-1 text-primary-signal">
        <span className="h-6 w-px bg-primary-signal/50" />
        <span className="text-base leading-none">↓</span>
      </div>

      <div className="flex w-full flex-col items-center rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-3.5 sm:p-4 text-center shadow-signal-glow">
        <span className="text-xs text-primary-signal uppercase">{t('substrate.tag')}</span>
        <span className="font-bold text-white">{t('substrate.stack')}</span>
      </div>
    </div>
  );
};

const ComparisonCards = () => {
  const tRsc = useTranslations('substrate.thesis.comparisons.rsc');
  const tTokens = useTranslations('substrate.thesis.comparisons.tokens');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8"
      >
        <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
          {tRsc('text')}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 border-t border-white/5 pt-4 font-mono text-xs">
          <span className="rounded border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-300">
            {tRsc('badge1')}
          </span>
          <span className="rounded border border-primary-signal/40 bg-primary-signal/10 px-3 py-1 font-semibold text-primary-signal">
            {tRsc('badge2')}
          </span>
        </div>
      </AnimatedBorder>

      <AnimatedBorder
        duration={5}
        color="#4D73FF"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8"
      >
        <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
          {tTokens('text')}
        </p>

        <div className="flex flex-col gap-3 border-t border-white/5 pt-4 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-zinc-400">
            <span>{tTokens('legacyTag')}</span>
            <span>{tTokens('modernTag')}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/2 p-3">
            <span className="text-red-400 wrap-anywhere">{'<styled.div css={...}>'}</span>
            <span className="font-bold text-primary-signal wrap-anywhere">
              @theme {'{ --color-... }'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-status-success">
            <span>✓</span>
            <span className="text-xs tracking-wider uppercase wrap-anywhere">
              {tTokens('status')}
            </span>
          </div>
        </div>
      </AnimatedBorder>
    </div>
  );
};

export const SubstrateThesis = () => {
  const t = useTranslations('substrate.thesis');

  return (
    <section
      id="substrate-thesis"
      aria-label="Substrate Architectural Thesis"
      className="relative flex w-full flex-col gap-8 sm:gap-12 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-12">
        <StaggerItem
          variant="fade"
          className="flex flex-col items-center gap-2.5 sm:gap-3 text-center"
        >
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-[clamp(2.1rem,8.5vw,4.5rem)] font-normal italic tracking-tight text-white leading-tight sm:text-7xl lg:text-8xl wrap-anywhere">
            {t('headline')}
          </h2>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <StaggerItem variant="rise" className="flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            <p className="font-sans text-base leading-relaxed text-zinc-300 sm:text-lg">
              {t.rich('intro.p1', {
                bold: (chunks) => <strong className="font-extrabold text-white">{chunks}</strong>,
              })}
            </p>
            <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
              {t('intro.p2')}
            </p>
            <p className="font-sans text-sm font-semibold leading-relaxed text-zinc-200 sm:text-base">
              {t('intro.p3')}
            </p>
          </StaggerItem>

          <StaggerItem variant="rise" className="lg:col-span-5">
            <MigrationFlow />
          </StaggerItem>
        </div>

        <ComparisonCards />

        <StaggerItem
          variant="rise"
          className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-black p-6 text-center sm:p-12 lg:p-16"
        >
          <h3 className="max-w-4xl font-serif text-2xl sm:text-5xl lg:text-6xl font-normal italic tracking-tight text-white leading-tight wrap-anywhere">
            &ldquo;{t('manifesto.quote')}&rdquo;
          </h3>

          <div className="flex max-w-3xl flex-col gap-4 text-center font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            <p>{t('manifesto.p1')}</p>
            <p>{t('manifesto.p2')}</p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
