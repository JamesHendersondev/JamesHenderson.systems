'use client';

import type { SystemLog } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading } from '@/components/ui';
import { Link } from '@/i18n/navigation';

interface ArchiveTableProps {
  readonly logs: readonly SystemLog[];
}

const SLUG_CATEGORY: Record<string, string> = {
  'outbox-race-condition': 'CONCURRENCY',
  'paseto-clock-skew': 'CRYPTOGRAPHY',
  'v8-isolate-memory-leak': 'V8_MEMORY',
  'argon2id-wasm-benchmarks': 'WASM_PARAMETER_STUDY',
  'dpop-replay-bloom-filter': 'REPLAY_DEFENSE',
};

export const ArchiveTable = ({ logs }: ArchiveTableProps) => {
  const t = useTranslations('archive.table');

  if (logs.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black p-12 text-center font-mono">
        <span className="text-status-warning">{t('noLogs')}</span>
        <p className="mt-2 text-xs text-zinc-400">{t('noLogsDesc')}</p>
      </div>
    );
  }

  return (
    <section
      aria-label="Systems Research Notes List"
      className="relative flex w-full flex-col gap-4"
    >
      <Stagger trigger="view" className="flex flex-col gap-4">
        {logs.map((log) => (
          <StaggerItem key={log.id} variant="rise" className="min-w-0">
            <Link
              href={`/archive/${log.slug}`}
              className="group block w-full focus-visible:outline-none"
            >
              <AnimatedBorder
                duration={4}
                color="#4D73FF"
                className="w-full"
                contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-4 sm:p-6 transition-all group-hover:border-primary-signal/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary-signal">{log.hexId}</span>
                    <span className="text-zinc-400">
                      {new Date(log.publishedAt).toISOString().split('T')[0]}
                    </span>
                  </div>
                  <span className="rounded border border-primary-signal/40 bg-primary-signal/10 px-2 py-0.5 text-xs font-bold text-primary-signal">
                    {t('categoryLabel')} {SLUG_CATEGORY[log.slug] ?? 'SYSTEMS_LAB'}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-clash text-lg sm:text-2xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-primary-signal wrap-anywhere">
                    <BreakableHeading text={log.title} />
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {log.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3 font-mono text-xs text-zinc-400 group-hover:text-zinc-200">
                  <span>{t('readPostMortem')}</span>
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
