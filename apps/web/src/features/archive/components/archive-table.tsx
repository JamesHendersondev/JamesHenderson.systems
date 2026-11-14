'use client';

import type { SystemLog } from '@acme/contracts';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder } from '@/components/ui';
import { Link } from '@/i18n/routing';

interface ArchiveTableProps {
  readonly logs: readonly SystemLog[];
}

const getSeverityStyle = (score: string) => {
  if (score.startsWith('5')) return 'text-status-error border-status-error/40 bg-status-error/10';
  if (score.startsWith('4'))
    return 'text-status-warning border-status-warning/40 bg-status-warning/10';
  return 'text-primary-signal border-primary-signal/40 bg-primary-signal/10';
};

export const ArchiveTable = ({ logs }: ArchiveTableProps) => {
  if (logs.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black p-12 text-center font-mono">
        <span className="text-status-warning">[ 0_MATCHING_SYSTEM_LOGS_FOUND ]</span>
        <p className="mt-2 text-xs text-zinc-500">
          No records match the current query filter. Try refining the search parameters.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="System Logs Records Table" className="relative flex w-full flex-col gap-4">
      <Stagger trigger="view" className="flex flex-col gap-4">
        {logs.map((log) => (
          <StaggerItem key={log.id} variant="rise">
            <Link
              href={`/archive/${log.slug}`}
              className="group block w-full focus-visible:outline-none"
            >
              <AnimatedBorder
                duration={4}
                color="#2E5BFF"
                className="w-full"
                contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-4 sm:p-6 transition-all group-hover:border-primary-signal/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary-signal">{log.hexId}</span>
                    <span className="text-zinc-500">
                      {new Date(log.publishedAt).toISOString().split('T')[0]}
                    </span>
                  </div>
                  <span
                    className={`rounded border px-2 py-0.5 text-[10px] font-bold ${getSeverityStyle(
                      log.severityScore,
                    )}`}
                  >
                    SEVERITY: {log.severityScore}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-clash text-lg sm:text-2xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-primary-signal break-words [overflow-wrap:anywhere]">
                    {log.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {log.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[11px] text-zinc-500 group-hover:text-zinc-300">
                  <span>[ READ_POST_MORTEM ]</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </AnimatedBorder>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
};
