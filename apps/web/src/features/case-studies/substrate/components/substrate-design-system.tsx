'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

interface PillarCardProps {
  readonly tag: string;
  readonly title: string;
  readonly desc: string;
  readonly metric: string;
  readonly accentColor?: string;
}

const PillarCard = ({ tag, title, desc, metric, accentColor = '#4D73FF' }: PillarCardProps) => (
  <StaggerItem variant="rise" className="flex h-full w-full min-w-0">
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={5}
        color={accentColor}
        className="w-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-5 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-col-reverse items-start gap-2.5 border-b border-white/10 pb-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span className="min-w-0 font-bold text-white uppercase tracking-wider text-xs sm:text-sm wrap-anywhere">
            {'//'} {title}
          </span>
          <span className="max-w-full rounded bg-white/5 px-2.5 py-1 text-xs text-zinc-300 border border-white/10 wrap-anywhere">
            <BreakableHeading text={tag} />
          </span>
        </div>

        <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-300">{desc}</p>

        <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-3 text-xs">
          <span className="font-bold text-primary-signal wrap-anywhere">{metric}</span>
          <StatusBeacon variant="success" size="sm" pulse />
        </div>
      </AnimatedBorder>
    </m.article>
  </StaggerItem>
);

const TokenCompilerTerminal = () => {
  const t = useTranslations('substrate.designSystem.terminal');

  return (
    <StaggerItem variant="rise" className="w-full min-w-0">
      <div className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-white/10 bg-black/95 p-5 sm:p-8 font-mono text-xs shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <StatusBeacon variant="primary" size="sm" pulse />
            <span className="font-bold text-white uppercase wrap-anywhere">{t('title')}</span>
          </div>
          <span className="text-xs text-primary-signal font-semibold uppercase">
            [ {t('badge')} ]
          </span>
        </div>

        <pre className="w-full overflow-x-auto text-xs leading-relaxed text-zinc-300 pt-2">
          <span className="text-zinc-400">
            {`/**
 * TAILWIND V4 DESIGN SYSTEM TOKENS (WCAG 2.2 AA CALIBRATED)
 * SOURCE: apps/web/src/styles/globals.css (@theme block)
 */`}
          </span>
          {'\n'}
          <span className="text-primary-signal">@theme</span> {'{\n'}
          {'  '}
          <span className="text-zinc-400">{'/* Surface & Canvas Primitives */'}</span>
          {'\n'}
          {'  --color-bg-base: '}
          <span className="text-status-success">#000000</span>;{'\n'}
          {'  --color-bg-elevated: '}
          <span className="text-status-success">#0f0f12</span>;{'\n'}
          {'  --color-border-subtle: '}
          <span className="text-status-success">#27272e</span>;{'\n'}
          {'  --color-primary-signal: '}
          <span className="text-sky-400">#4d73ff</span>;{'\n'}
          {'  --color-text-muted: '}
          <span className="text-status-success">#a1a1aa</span>;{'\n'}
          {'  --color-text-dim: '}
          <span className="text-status-success">#71717a</span>;{'\n\n'}
          {'  '}
          <span className="text-zinc-400">{'/* Fluid Typography Font Stacks */'}</span>
          {'\n'}
          {'  --font-sans: '}
          <span className="text-white">var(--font-geist-sans)</span>;{'\n'}
          {'  --font-mono: '}
          <span className="text-white">var(--font-mono)</span>;{'\n'}
          {'  --font-clash: '}
          <span className="text-white">var(--font-clash)</span>;{'\n'}
          {'}'}
        </pre>
      </div>
    </StaggerItem>
  );
};

export const SubstrateDesignSystem = () => {
  const t = useTranslations('substrate.designSystem');

  return (
    <section
      id="substrate-design-system"
      aria-label="Substrate Design System and Token Engine"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PillarCard
            tag={t('cards.grid.tag')}
            title={t('cards.grid.title')}
            desc={t('cards.grid.desc')}
            metric={t('cards.grid.metric')}
            accentColor="#4D73FF"
          />
          <PillarCard
            tag={t('cards.color.tag')}
            title={t('cards.color.title')}
            desc={t('cards.color.desc')}
            metric={t('cards.color.metric')}
            accentColor="#ffffff"
          />
          <PillarCard
            tag={t('cards.typography.tag')}
            title={t('cards.typography.title')}
            desc={t('cards.typography.desc')}
            metric={t('cards.typography.metric')}
            accentColor="#10B981"
          />
          <PillarCard
            tag={t('cards.states.tag')}
            title={t('cards.states.title')}
            desc={t('cards.states.desc')}
            metric={t('cards.states.metric')}
            accentColor="#38BDF8"
          />
        </div>

        <TokenCompilerTerminal />
      </Stagger>
    </section>
  );
};
