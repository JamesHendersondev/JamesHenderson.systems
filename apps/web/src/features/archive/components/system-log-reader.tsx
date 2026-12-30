'use client';

import type { SystemLog } from '@acme/contracts';
import { useLocale, useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, Button, StatusBeacon } from '@/components/ui';
import { Link } from '@/i18n/navigation';

interface SystemLogReaderProps {
  readonly log: SystemLog;
}

const SLUG_CATEGORY: Record<string, string> = {
  'outbox-race-condition': 'CONCURRENCY',
  'paseto-clock-skew': 'CRYPTOGRAPHY',
  'v8-isolate-memory-leak': 'V8_MEMORY',
  'argon2id-wasm-benchmarks': 'WASM_PARAMETER_STUDY',
  'dpop-replay-bloom-filter': 'REPLAY_DEFENSE',
};

export const SystemLogReader = ({ log }: SystemLogReaderProps) => {
  const t = useTranslations('archive.reader');
  const locale = useLocale();

  const formattedDate = new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(log.publishedAt));

  return (
    <article
      id="system-log-reader"
      aria-label={`Systems Research Note ${log.hexId}`}
      className="relative flex w-full min-w-0 flex-col gap-8 sm:gap-10"
    >
      <Stagger trigger="mount" className="flex min-w-0 flex-col gap-6 sm:gap-8">
        <StaggerItem variant="fade">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400">
            <Link href="/archive" className="hover:text-primary-signal">
              {t('archiveDirectory')}
            </Link>
            <span>&gt;</span>
            <span className="text-primary-signal font-bold">[ {log.hexId} ]</span>
          </div>
        </StaggerItem>

        <StaggerItem variant="slide" className="min-w-0">
          <div className="flex min-w-0 flex-col gap-4">
            <h1 className="font-clash text-[clamp(1.15rem,4.5vw,3.25rem)] font-extrabold uppercase tracking-tight text-white leading-tight wrap-anywhere">
              <BreakableHeading text={log.title} />
            </h1>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-300 border-b border-white/10 pb-4 sm:pb-6">
              <span>
                {t('date')} {formattedDate}
              </span>
              <span>{'//'}</span>
              <span>
                {t('categoryLabel')} {SLUG_CATEGORY[log.slug] ?? 'SYSTEMS_LAB'}
              </span>
              <span>{'//'}</span>
              <span className="flex items-center gap-2.5 text-status-success font-semibold">
                <StatusBeacon variant="success" size="sm" pulse />
                {t('status')}
              </span>
            </div>
          </div>
        </StaggerItem>

        <StaggerItem variant="rise" className="min-w-0">
          <div className="rounded-2xl border border-primary-signal/30 bg-primary-signal/5 p-4 sm:p-6 font-mono text-xs leading-relaxed text-zinc-300">
            <span className="font-bold text-primary-signal uppercase">{t('summary')}</span>
            <p className="mt-2 font-sans text-sm text-zinc-200">{log.summary}</p>
          </div>
        </StaggerItem>

        <StaggerItem variant="rise" className="w-full min-w-0">
          <AnimatedBorder
            duration={6}
            color="#ffffff"
            className="w-full"
            contentClassName="rounded-3xl border border-white/10 bg-black p-4 sm:p-8 lg:p-10 font-mono text-xs leading-relaxed text-zinc-300 shadow-2xl overflow-hidden"
          >
            <div className="flex w-full min-w-0 flex-col gap-6 font-mono text-xs leading-6 text-zinc-300 overflow-x-auto">
              <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-zinc-300 wrap-break-word">
                {log.contentMdx}
              </pre>
            </div>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="fade" className="pt-2">
          <Button variant="secondary" size="md" asChild>
            <Link href="/archive">{t('return')}</Link>
          </Button>
        </StaggerItem>
      </Stagger>
    </article>
  );
};
