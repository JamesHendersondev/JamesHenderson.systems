'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import type * as React from 'react';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader } from '@/components/ui';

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

  return (
    <section
      id="axiom-thesis"
      aria-label="Axiom Technical Thesis"
      className="relative flex w-full flex-col gap-8 pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />
      </Stagger>
    </section>
  );
};
