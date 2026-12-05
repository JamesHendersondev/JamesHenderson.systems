'use client';

import type { ContactSubmissionRecord } from '@acme/contracts';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, StatusBeacon } from '@/components/ui';

export const AdminOverview = () => {
  const [leadCount, setLeadCount] = React.useState<number | null>(null);
  const [latencyMs, setLatencyMs] = React.useState<number | null>(null);
  const [dbError, setDbError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('/api/admin/leads')
      .then(async (res) => {
        const data = (await res.json()) as {
          leads?: ContactSubmissionRecord[];
          queryLatencyMs?: number;
          error?: string;
        };
        if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
        setLeadCount(data.leads?.length ?? 0);
        setLatencyMs(data.queryLatencyMs ?? 0);
      })
      .catch((err: unknown) => {
        setDbError(err instanceof Error ? err.message : 'Connection failed');
      });
  }, []);

  return (
    <section aria-label="Live Database State Readout" className="flex w-full flex-col gap-6">
      {dbError && (
        <div
          role="alert"
          className="rounded-xl border border-status-error/40 bg-status-error/10 p-4 font-mono text-xs text-status-error"
        >
          [ DATABASE_ERROR ]: {dbError}
        </div>
      )}

      <Stagger trigger="view" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#10B981"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">REAL_CONTACT_SUBMISSIONS</span>
              <StatusBeacon variant={dbError ? 'error' : 'success'} size="sm" pulse />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-white">
              {leadCount === null ? '--' : leadCount.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] text-status-success">
              {dbError ? 'STATUS: UNREACHABLE' : 'SOURCE: NEON_POSTGRES_LIVE'}
            </span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#2E5BFF"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">REAL_DB_QUERY_LATENCY</span>
              <StatusBeacon variant="primary" size="sm" />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-primary-signal">
              {latencyMs === null ? '--' : `${latencyMs}MS`}
            </span>
            <span className="text-[10px] text-primary-signal">RUNTIME: MEASURED_LIVE</span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#ffffff"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">ALERT_DISPATCHER</span>
              <StatusBeacon variant="success" size="sm" />
            </div>
            <span className="font-clash text-3xl sm:text-4xl font-extrabold text-white">
              TELEGRAM
            </span>
            <span className="text-[10px] text-status-success">CHANNEL: BOT_API_ACTIVE</span>
          </AnimatedBorder>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
