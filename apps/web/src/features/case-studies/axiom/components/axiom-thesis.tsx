'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import type * as React from 'react';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

interface ThesisCardProps {
  readonly children: React.ReactNode;
}

const ThesisCard = ({ children }: ThesisCardProps) => (
  <StaggerItem variant="rise" className="flex flex-1 min-w-0">
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="flex w-full"
    >
      <AnimatedBorder
        duration={5}
        color="#ffffff"
        className="w-full"
        contentClassName="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8"
      >
        {children}
      </AnimatedBorder>
    </m.article>
  </StaggerItem>
);

export const AxiomThesisSection = () => {
  const t = useTranslations('axiom.thesis');
  const edgeTags = t.raw('cards.edge.tags') as readonly string[];
  const ormTags = t.raw('cards.orm.tags') as readonly string[];
  const cryptoTags = t.raw('cards.crypto.tags') as readonly string[];

  return (
    <section
      id="axiom-thesis"
      aria-label="Axiom Technical Thesis"
      className="relative flex w-full flex-col gap-8 pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ThesisCard>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                  {t('cards.edge.id')}
                </span>
                <StatusBeacon variant="primary" size="sm" />
              </div>
              <h3 className="font-clash text-2xl font-bold uppercase text-white sm:text-3xl leading-snug">
                {t('cards.edge.title')}
              </h3>
              <p className="font-sans text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {t('cards.edge.desc')}
              </p>
            </div>
            <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-500 uppercase">BENCHMARK:</span>
                <span className="font-bold text-status-success">{t('cards.edge.metric')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {edgeTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-white/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-zinc-400 uppercase"
                  >
                    [ {tag} ]
                  </span>
                ))}
              </div>
            </div>
          </ThesisCard>

          <ThesisCard>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                  {t('cards.orm.id')}
                </span>
                <StatusBeacon variant="primary" size="sm" />
              </div>
              <h3 className="font-clash text-2xl font-bold uppercase text-white sm:text-3xl leading-snug">
                {t('cards.orm.title')}
              </h3>
              <p className="font-sans text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {t('cards.orm.desc')}
              </p>
            </div>
            <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-500 uppercase">BENCHMARK:</span>
                <span className="font-bold text-status-success">{t('cards.orm.metric')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ormTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-white/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-zinc-400 uppercase"
                  >
                    [ {tag} ]
                  </span>
                ))}
              </div>
            </div>
          </ThesisCard>

          <ThesisCard>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                  {t('cards.crypto.id')}
                </span>
                <StatusBeacon variant="primary" size="sm" />
              </div>
              <h3 className="font-clash text-2xl font-bold uppercase text-white sm:text-3xl leading-snug">
                {t('cards.crypto.title')}
              </h3>
              <p className="font-sans text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {t('cards.crypto.desc')}
              </p>
            </div>
            <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-500 uppercase">BENCHMARK:</span>
                <span className="font-bold text-status-success">{t('cards.crypto.metric')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cryptoTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-white/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-zinc-400 uppercase"
                  >
                    [ {tag} ]
                  </span>
                ))}
              </div>
            </div>
          </ThesisCard>
        </div>
      </Stagger>
    </section>
  );
};
