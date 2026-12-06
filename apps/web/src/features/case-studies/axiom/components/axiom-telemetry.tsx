'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';
import { siteConfig } from '@/config/site';

interface ProofSummaryCardProps {
  readonly color: string;
  readonly variant: 'primary' | 'success';
  readonly pulse?: boolean;
  readonly title: string;
  readonly desc: string;
  readonly metric: string;
  readonly metricClassName: string;
}

const ProofSummaryCard = ({
  color,
  variant,
  pulse = false,
  title,
  desc,
  metric,
  metricClassName,
}: ProofSummaryCardProps) => (
  <StaggerItem variant="rise">
    <AnimatedBorder
      duration={5}
      color={color}
      className="w-full h-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="min-w-0 font-bold text-white uppercase wrap-anywhere">{title}</span>
        <StatusBeacon variant={variant} size="sm" pulse={pulse} />
      </div>
      <p className="font-sans text-xs leading-relaxed text-zinc-300">{desc}</p>
      <span className={`text-xs font-bold ${metricClassName}`}>{metric}</span>
    </AnimatedBorder>
  </StaggerItem>
);

interface EvidenceListPanelProps {
  readonly color: string;
  readonly title: string;
  readonly badge: string;
  readonly badgeTone: 'primary' | 'success';
  readonly items: readonly string[];
}

const EvidenceListPanel = ({ color, title, badge, badgeTone, items }: EvidenceListPanelProps) => (
  <StaggerItem variant="rise" className="min-w-0">
    <AnimatedBorder
      duration={5}
      color={color}
      className="w-full h-full"
      contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-5 sm:p-7 font-mono text-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="min-w-0 font-bold text-white uppercase wrap-anywhere">
          <BreakableHeading text={title} />
        </span>
        <span
          className={`shrink-0 rounded px-2.5 py-0.5 text-xs font-bold ${
            badgeTone === 'success'
              ? 'border border-status-success/40 bg-status-success/10 text-status-success'
              : 'border border-primary-signal/40 bg-primary-signal/10 text-primary-signal'
          }`}
        >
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

const AxiomEvidenceLinks = () => {
  const t = useTranslations('axiom.telemetry');
  const repoUrl = siteConfig.projects.axiomAuth.github;

  return (
    <StaggerItem variant="fade">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black p-4 sm:px-6 font-mono text-xs">
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-primary-signal hover:underline"
        >
          {t('repoLinkLabel')}
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`${repoUrl}/blob/main/docs/api/auth-v1.yaml`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-white hover:underline"
          >
            {t('specLinkLabel')}
          </a>
          <a
            href={`${repoUrl}/blob/main/docs/testing/01-testing-strategy.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-white hover:underline"
          >
            {t('docsLinkLabel')}
          </a>
        </div>
      </div>
    </StaggerItem>
  );
};

export const AxiomTelemetrySection = () => {
  const t = useTranslations('axiom.telemetry');
  const suites = t.raw('suites') as readonly string[];
  const failures = t.raw('failures') as readonly string[];

  return (
    <section
      id="axiom-telemetry"
      aria-label="Axiom Verifiable Repository Evidence"
      className="relative flex w-full flex-col gap-6 sm:gap-8 pt-4 sm:pt-8"
    >
      <Stagger trigger="view" className="flex flex-col gap-6 sm:gap-8">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ProofSummaryCard
            color="#4D73FF"
            variant="primary"
            pulse
            title={t('isolateTitle')}
            desc={t('isolateDesc')}
            metric={t('isolateMetric')}
            metricClassName="text-primary-signal"
          />
          <ProofSummaryCard
            color="#10B981"
            variant="success"
            pulse
            title={t('cryptoTitle')}
            desc={t('cryptoDesc')}
            metric={t('cryptoMetric')}
            metricClassName="text-status-success"
          />
          <ProofSummaryCard
            color="#ffffff"
            variant="primary"
            title={t('auditTitle')}
            desc={t('auditDesc')}
            metric={t('auditMetric')}
            metricClassName="text-zinc-300"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <EvidenceListPanel
            color="#4D73FF"
            title={t('suitesTitle')}
            badge={t('suitesBadge')}
            badgeTone="primary"
            items={suites}
          />
          <EvidenceListPanel
            color="#10B981"
            title={t('failuresTitle')}
            badge={t('failuresBadge')}
            badgeTone="success"
            items={failures}
          />
        </div>

        <AxiomEvidenceLinks />
      </Stagger>
    </section>
  );
};
