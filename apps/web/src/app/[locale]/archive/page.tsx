'use client';

import * as React from 'react';
import { ArchiveHeader, ArchiveTable, SYSTEM_LOGS_DATA } from '@/features/archive';

const ArchiveDirectoryPage = () => {
  const [searchQuery, setSearchQuery] = React.useState<string>('');

  const filteredLogs = React.useMemo(() => {
    if (!searchQuery.trim()) return SYSTEM_LOGS_DATA;

    const q = searchQuery.toLowerCase();
    return SYSTEM_LOGS_DATA.filter((log) => {
      return (
        log.title.toLowerCase().includes(q) ||
        log.hexId.toLowerCase().includes(q) ||
        log.summary.toLowerCase().includes(q) ||
        log.severityScore.includes(q)
      );
    });
  }, [searchQuery]);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <ArchiveHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalEntries={SYSTEM_LOGS_DATA.length}
        />
        <ArchiveTable logs={filteredLogs} />
      </div>
    </main>
  );
};

export default ArchiveDirectoryPage;
