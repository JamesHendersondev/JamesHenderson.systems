'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

interface ArchiveHeaderProps {
  readonly searchQuery: string;
  readonly onSearchChange: (query: string) => void;
  readonly totalEntries: number;
}

export const ArchiveHeader = ({
  searchQuery,
  onSearchChange,
  totalEntries,
}: ArchiveHeaderProps) => {
  const t = useTranslations('archive.header');

  return (
    <section
      id="archive-header"
      aria-label="System Logs Directory Header and Search Engine"
      className="relative flex w-full flex-col gap-6 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-12 shadow-2xl"
    >
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-primary-signal font-mono text-[11px] sm:text-sm tracking-wider wrap-anywhere"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="lg:col-span-8">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                placeholder={t('searchPlaceholder')}
                onChange={(e) => onSearchChange(e.target.value)}
                className="h-12 w-full rounded-xl border bg-black/80 px-4 font-mono text-xs sm:text-sm placeholder:text-[11px] sm:placeholder:text-sm placeholder:text-text-dim transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 rounded bg-white/10 px-2 py-0.5 font-mono text-xs text-zinc-400 hover:text-white"
                >
                  ESC
                </button>
              )}
            </div>
          </StaggerItem>

          <StaggerItem
            variant="rise"
            className="flex flex-col gap-2 font-mono text-xs lg:col-span-4"
          >
            <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3">
              <span className="text-zinc-400">{t('totalRecords')}</span>
              <span className="font-bold text-white">
                [ {totalEntries.toString().padStart(2, '0')} ]
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 p-3">
              <span className="text-zinc-400">{t('filterLatency')}</span>
              <span className="flex items-center gap-1.5 font-bold text-status-success">
                <StatusBeacon variant="success" size="sm" pulse />
                &lt; 50MS
              </span>
            </div>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
