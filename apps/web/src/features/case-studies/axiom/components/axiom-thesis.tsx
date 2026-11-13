'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui';

const renderBoldText = (text: string) => {
  return text.split(/(<bold>[\s\S]*?<\/bold>)/g).map((part) => {
    if (part.startsWith('<bold>') && part.endsWith('</bold>')) {
      const content = part.slice(6, -7);
      return (
        <strong key={`bold-${content}`} className="font-extrabold text-white">
          {content}
        </strong>
      );
    }
    return part;
  });
};

const MigrationFlow = () => {
  const t = useTranslations('axiom.thesis.migration');

  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/80 p-6 font-mono text-xs sm:p-8">
      <div className="flex w-full flex-col items-center rounded-xl border border-white/10 bg-white/2 p-4 text-center">
        <span className="text-[10px] text-zinc-500 uppercase">{t('monolith.tag')}</span>
        <span className="font-bold text-zinc-300">{t('monolith.stack')}</span>
      </div>

      <div className="flex flex-col items-center gap-1 text-primary-signal">
        <span className="h-6 w-px bg-primary-signal/50" />
        <span className="text-base leading-none">↓</span>
      </div>

      <div className="flex w-full flex-col items-center rounded-xl border border-primary-signal/40 bg-primary-signal/10 p-4 text-center shadow-[0_0_20px_rgba(46,91,255,0.2)]">
        <span className="text-[10px] text-primary-signal uppercase">{t('edge.tag')}</span>
        <span className="font-bold text-white">{t('edge.stack')}</span>
      </div>
    </div>
  );
};

const ComparisonCards = () => {
  const tOrm = useTranslations('axiom.thesis.comparisons.orm');
  const tCrypto = useTranslations('axiom.thesis.comparisons.crypto');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8"
      >
        <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
          {tOrm('text')}
        </p>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/5 pt-4 font-mono text-xs">
          <span className="rounded border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-300">
            {tOrm('badge1')}
          </span>
          <span className="rounded border border-primary-signal/40 bg-primary-signal/10 px-3 py-1 font-semibold text-primary-signal">
            {tOrm('badge2')}
          </span>
        </div>
      </AnimatedBorder>

      <AnimatedBorder
        duration={5}
        color="#2E5BFF"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8"
      >
        <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
          {tCrypto('text')}
        </p>

        <div className="flex flex-col gap-3 border-t border-white/5 pt-4 font-mono text-[11px]">
          <div className="flex items-center justify-between text-zinc-500">
            <span>{tCrypto('jwtTag')}</span>
            <span>{tCrypto('pasetoTag')}</span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/2 p-3">
            <span className="text-red-400">{'{"alg": "HS256", "typ": "JWT"}'}</span>
            <span className="font-bold text-primary-signal">v4.public.ey...</span>
          </div>

          <div className="flex items-center gap-2 text-status-success">
            <span>✓</span>
            <span className="text-[10px] tracking-wider uppercase">{tCrypto('status')}</span>
          </div>
        </div>
      </AnimatedBorder>
    </div>
  );
};

export const AxiomThesisSection = () => {
  const t = useTranslations('axiom.thesis');

  return (
    <section
      id="axiom-thesis"
      aria-label="Axiom Technical Thesis"
      className="relative flex w-full flex-col gap-12 pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-12">
        <StaggerItem variant="fade" className="flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-5xl font-normal italic tracking-tight text-white sm:text-7xl lg:text-8xl">
            {t('headline')}
          </h2>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <StaggerItem variant="rise" className="flex flex-col gap-5 lg:col-span-7">
            <p className="font-sans text-base leading-relaxed text-zinc-300 sm:text-lg">
              {renderBoldText(t('intro.p1'))}
            </p>
            <p className="font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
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
          className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-black p-8 text-center sm:p-12 lg:p-16"
        >
          <h3 className="max-w-4xl font-serif text-3xl font-normal italic tracking-tight text-white sm:text-5xl lg:text-6xl">
            &ldquo;{t('manifesto.quote')}&rdquo;
          </h3>

          <div className="flex max-w-3xl flex-col gap-4 text-center font-sans text-sm leading-relaxed text-zinc-400 sm:text-base">
            <p>{t('manifesto.p1')}</p>
            <p>{t('manifesto.p2')}</p>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
