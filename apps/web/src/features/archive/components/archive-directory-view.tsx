'use client';

import type { SystemLog } from '@acme/contracts';
import * as React from 'react';
import { ArchiveHeader } from './archive-header';
import { ArchiveTable } from './archive-table';

interface ArchiveDirectoryViewProps {
  readonly logs: readonly SystemLog[];
}

const SLUG_CATEGORY: Record<string, string> = {
  'outbox-race-condition': 'CONCURRENCY',
  'paseto-clock-skew': 'CRYPTOGRAPHY',
  'v8-isolate-memory-leak': 'V8_MEMORY',
  'argon2id-wasm-benchmarks': 'WASM_PARAMETER_STUDY',
  'dpop-replay-bloom-filter': 'REPLAY_DEFENSE',
};

export const ArchiveDirectoryView = ({ logs }: ArchiveDirectoryViewProps) => {
  const [searchQuery, setSearchQuery] = React.useState<string>('');

  const filteredLogs = React.useMemo(() => {
    if (!searchQuery.trim()) return logs;

    const q = searchQuery.toLowerCase();
    return logs.filter((log) => {
      const category = (SLUG_CATEGORY[log.slug] ?? '').toLowerCase();
      return (
        log.title.toLowerCase().includes(q) ||
        log.hexId.toLowerCase().includes(q) ||
        log.summary.toLowerCase().includes(q) ||
        category.includes(q)
      );
    });
  }, [logs, searchQuery]);

  return (
    <>
      <ArchiveHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalEntries={logs.length}
      />
      <ArchiveTable logs={filteredLogs} />
    </>
  );
};
