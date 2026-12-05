'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

interface PillarCardProps {
  readonly tag: string;
  readonly title: string;
  readonly desc: string;
  readonly metric: string;
  readonly accentColor?: string;
}

const PillarCard = ({ tag, title, desc, metric, accentColor = '#2E5BFF' }: PillarCardProps) => (
  <StaggerItem variant="rise" className="flex h-full w-full">
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="flex w-full"
    >
      <AnimatedBorder
        duration={5}
        color={accentColor}
        className="w-full"
        contentClassName="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-bold text-white uppercase tracking-wider text-xs sm:text-sm wrap-anywhere">
            {'//'} {title}
          </span>
          <span className="rounded bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300 border border-white/10 shrink-0">
            {tag}
          </span>
        </div>

        <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-300">{desc}</p>

        <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[11px]">
          <span className="font-bold text-primary-signal">{metric}</span>
          <StatusBeacon variant="success" size="sm" pulse />
        </div>
      </AnimatedBorder>
    </m.article>
  </StaggerItem>
);

const RedactionTerminal = () => (
  <StaggerItem variant="rise">
    <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-black/95 p-5 sm:p-8 font-mono text-xs shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <StatusBeacon variant="primary" size="sm" pulse />
          <span className="font-bold text-white uppercase">
            SECRET_REDACTION_ENGINE (redact.ts)
          </span>
        </div>
        <span className="text-[10px] text-status-success font-semibold uppercase">
          [ 6_REGEX_SHIELDS_ARMED ]
        </span>
      </div>

      <pre className="overflow-x-auto text-[11px] leading-relaxed text-zinc-300 pt-2">
        <span className="text-zinc-500">
          {`// Built-in secret shielding before LLM transmission
export const redactSecrets = (text: string) => {`}
        </span>
        {'\n'}
        {'  '}
        <span className="text-primary-signal">PRIVATE_KEY:</span>{' '}
        <span className="text-status-error">/-----BEGIN [A-Z ]+PRIVATE KEY-----/g</span>
        {'\n'}
        {'  '}
        <span className="text-primary-signal">GITHUB_TOKEN:</span>{' '}
        <span className="text-status-error">{'/\\b(gh[pousr]_[A-Za-z0-9_]{(36, 255)})\\b/g'}</span>
        {'\n'}
        {'  '}
        <span className="text-primary-signal">GOOGLE_API_KEY:</span>{' '}
        <span className="text-status-error">{'/\\b(AIza[0-9A-Za-z_-]{(30, 40)})\\b/g'}</span>
        {'\n'}
        {'  '}
        <span className="text-primary-signal">AWS_ACCESS_KEY:</span>{' '}
        <span className="text-status-error">/\\b(AKIA[0-9A-Z]{16})\\b/g</span>
        {'\n'}
        <span className="text-zinc-500">
          {'  // Sanitized diff replacement: [REDACTED_SECRET]\n}'}
        </span>
      </pre>
    </div>
  </StaggerItem>
);

export const AiCommitArchitecture = () => {
  const t = useTranslations('aiCommit.architecture');

  return (
    <section
      id="ai-commit-architecture"
      aria-label="AI Commit Gen Architecture and Privacy Engine"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader
          title={t('header.title')}
          titleClassName="text-[clamp(1.15rem,5.2vw,2.5rem)] sm:text-6xl wrap-anywhere"
          subtitle={t('header.subtitle')}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <PillarCard
            tag={t('cards.privacy.tag')}
            title={t('cards.privacy.title')}
            desc={t('cards.privacy.desc')}
            metric={t('cards.privacy.metric')}
            accentColor="#10B981"
          />
          <PillarCard
            tag={t('cards.redact.tag')}
            title={t('cards.redact.title')}
            desc={t('cards.redact.desc')}
            metric={t('cards.redact.metric')}
            accentColor="#2E5BFF"
          />
          <PillarCard
            tag={t('cards.budget.tag')}
            title={t('cards.budget.title')}
            desc={t('cards.budget.desc')}
            metric={t('cards.budget.metric')}
            accentColor="#ffffff"
          />
        </div>

        <RedactionTerminal />
      </Stagger>
    </section>
  );
};
