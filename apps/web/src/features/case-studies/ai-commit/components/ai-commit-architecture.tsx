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

const REDACT_SNIPPET = String.raw`// Source: ai-commit-generator/src/core/redact.ts
const SECRET_PATTERNS: readonly RegExp[] = [
  /-----BEGIN [A-Z ]+PRIVATE KEY-----/g,
  /\b(gh[pousr]_[A-Za-z0-9_]{36,255})\b/g,
  /\b(AIza[0-9A-Za-z_-]{30,40})\b/g,
  /\b(AKIA[0-9A-Z]{16})\b/g,
  /\b(xox[baprs]-[0-9A-Za-z-]{10,100})\b/g,
  /(?:PASSWORD|SECRET|TOKEN|API_KEY)\s*[:=]\s*['"][^'"]{8,}['"]/gi,
];

export const redactSecrets = (text: string) => {
  let secretsCount = 0;
  const redactedText = SECRET_PATTERNS.reduce((acc, pattern) => {
    return acc.replace(pattern, () => {
      secretsCount += 1;
      return '[REDACTED_SECRET]';
    });
  }, text);
  return { redactedText, secretsCount };
};`;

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

const RedactionTerminal = () => (
  <StaggerItem variant="rise" className="w-full min-w-0">
    <div className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-white/10 bg-black/95 p-5 sm:p-8 font-mono text-xs shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <StatusBeacon variant="primary" size="sm" pulse />
          <span className="font-bold text-white uppercase wrap-anywhere">
            REGEX_REDACTION_ENGINE (redact.ts)
          </span>
        </div>
        <span className="text-xs text-status-success font-semibold uppercase">
          [ 6_REGEX_PATTERNS ]
        </span>
      </div>

      <pre className="w-full overflow-x-auto text-xs leading-relaxed text-zinc-300 pt-2">
        {REDACT_SNIPPET}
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
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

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
            accentColor="#4D73FF"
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
