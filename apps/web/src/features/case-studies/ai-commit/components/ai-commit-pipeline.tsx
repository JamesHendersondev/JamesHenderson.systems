'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

const CLI_PREVIEW_OUTPUT = [
  '$ aic',
  '◇ injected env (0) from ../ai-commit-generator/.env',
  '◇ injected env (3) from .env',
  '│',
  '◇ Generated via gemini-flash-lite-latest (key #1 of 23)',
  '  Context: 19,801 tokens (61,945 chars) | Completion: 52 tokens | Total: 19,853 tokens',
  '',
  '═══════════ Commit Preview ═══════════',
  'fix(api,web): resolve cross-cutting reliability and data privacy enhancements',
  '',
  'Refactor API error handling and background task scheduling while',
  'updating localization bundles, privacy notices, and test suites.',
  '══════════════════════════════════════',
  '',
  '◇ What would you like to do?',
  '│ ● Accept and Commit',
  '',
  '$ ai-commit doctor',
  '✔ Git Repository: Online (Active branch: main)',
  '✔ Ollama (Local): Service online at http://localhost:11434',
].join('\n');

interface PipelineFeatureCardProps {
  readonly color: string;
  readonly beaconVariant: 'primary' | 'success' | 'warning';
  readonly pulse?: boolean;
  readonly tag: string;
  readonly title: string;
  readonly desc: string;
  readonly footer: string;
  readonly footerAccentClass: string;
}

const PipelineFeatureCard = ({
  color,
  beaconVariant,
  pulse = false,
  tag,
  title,
  desc,
  footer,
  footerAccentClass,
}: PipelineFeatureCardProps) => (
  <StaggerItem variant="rise" className="min-w-0">
    <AnimatedBorder
      duration={5}
      color={color}
      className="w-full h-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span className="font-bold text-primary-signal uppercase text-xs wrap-anywhere">
          <BreakableHeading text={tag} />
        </span>
        <StatusBeacon variant={beaconVariant} size="sm" pulse={pulse} />
      </div>
      <div className="flex flex-col gap-1.5">
        <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
          {title}
        </h4>
        <p className="font-sans text-xs leading-relaxed text-zinc-300">{desc}</p>
      </div>
      <div className={`border-t border-white/5 pt-2 text-xs ${footerAccentClass}`}>{footer}</div>
    </AnimatedBorder>
  </StaggerItem>
);

const CliPreviewTerminal = () => {
  const t = useTranslations('aiCommit.pipeline');

  return (
    <StaggerItem variant="rise" className="w-full min-w-0">
      <div className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-white/10 bg-black/95 p-5 sm:p-8 font-mono text-xs shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <StatusBeacon variant="success" size="sm" pulse />
            <span className="font-bold text-white uppercase wrap-anywhere">
              <BreakableHeading text={t('cliTitle')} />
            </span>
          </div>
          <span className="text-xs text-primary-signal font-semibold uppercase">
            [ {t('cliBadge')} ]
          </span>
        </div>
        <pre className="w-full overflow-x-auto text-xs leading-relaxed text-zinc-300 pt-2">
          {CLI_PREVIEW_OUTPUT}
        </pre>
      </div>
    </StaggerItem>
  );
};

interface EvidenceListPanelProps {
  readonly color: string;
  readonly title: string;
  readonly badge: string;
  readonly items: readonly string[];
}

const EvidenceListPanel = ({ color, title, badge, items }: EvidenceListPanelProps) => (
  <StaggerItem variant="rise" className="min-w-0">
    <AnimatedBorder
      duration={5}
      color={color}
      className="w-full h-full"
      contentClassName="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-black p-5 sm:p-7 font-mono text-xs shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="min-w-0 font-bold text-white uppercase wrap-anywhere">
          <BreakableHeading text={title} />
        </span>
        <span className="shrink-0 rounded border border-primary-signal/40 bg-primary-signal/10 px-2.5 py-0.5 text-xs font-bold text-primary-signal">
          {badge}
        </span>
      </div>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-zinc-300"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-signal" />
            <span className="min-w-0 wrap-break-word">{item}</span>
          </li>
        ))}
      </ul>
    </AnimatedBorder>
  </StaggerItem>
);

const InstallAndRepoLinks = () => {
  const t = useTranslations('aiCommit.pipeline');
  const repoUrl = siteConfig.projects.aiCommitGen.github;

  return (
    <StaggerItem variant="fade">
      <m.div
        whileHover={{ scale: 1.005 }}
        transition={{ duration: 0.15, ease: MOTION_EASE }}
        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="shrink-0 text-primary-signal font-bold">[ VERIFIED_INSTALL ]</span>
            <span className="min-w-0 text-zinc-300 break-all">
              git clone https://github.com/JamesHendersondev/ai-commit-generator.git &amp;&amp; cd
              ai-commit-generator &amp;&amp; pnpm install &amp;&amp; pnpm build &amp;&amp; pnpm link
              --global
            </span>
          </div>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap rounded bg-primary-signal/15 px-3 py-1.5 text-primary-signal font-bold self-start sm:self-auto hover:bg-primary-signal hover:text-white transition-colors"
          >
            ai-commit --all ↗
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-primary-signal hover:underline"
          >
            {t('repoLinkLabel')}
          </a>
          <a
            href={`${repoUrl}/blob/main/README.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-white hover:underline"
          >
            {t('docsLinkLabel')}
          </a>
        </div>
      </m.div>
    </StaggerItem>
  );
};

export const AiCommitPipeline = () => {
  const t = useTranslations('aiCommit.pipeline');
  const suites = t.raw('suites') as readonly string[];
  const failures = t.raw('failures') as readonly string[];

  return (
    <section
      id="ai-commit-pipeline"
      aria-label="AI Commit Gen Linter, CLI Preview, and Test Verification"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <PipelineFeatureCard
            color="#4D73FF"
            beaconVariant="primary"
            pulse
            tag={t('treeLock.tag')}
            title={t('treeLock.title')}
            desc={t('treeLock.desc')}
            footer="ATOMIC: git.getWriteTree() SHA VERIFICATION"
            footerAccentClass="text-zinc-400"
          />
          <PipelineFeatureCard
            color="#10B981"
            beaconVariant="success"
            pulse
            tag={t('linter.tag')}
            title={t('linter.title')}
            desc={t('linter.desc')}
            footer="AUTOMATED: wrapDescription(text, 72)"
            footerAccentClass="text-status-success"
          />
          <PipelineFeatureCard
            color="#ffffff"
            beaconVariant="warning"
            tag={t('hook.tag')}
            title={t('hook.title')}
            desc={t('hook.desc')}
            footer="INTEGRATION: prepare-commit-msg"
            footerAccentClass="text-zinc-400"
          />
        </div>

        <CliPreviewTerminal />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <EvidenceListPanel
            color="#4D73FF"
            title={t('suitesTitle')}
            badge={t('suitesBadge')}
            items={suites}
          />
          <EvidenceListPanel
            color="#10B981"
            title={t('failuresTitle')}
            badge={t('failuresBadge')}
            items={failures}
          />
        </div>

        <InstallAndRepoLinks />
      </Stagger>
    </section>
  );
};
