import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ArchiveHeader, ArchiveTable, getSystemLogs } from '@/features/archive';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'archive.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ArchiveDirectoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const logs = getSystemLogs(locale);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <ArchiveHeader searchQuery="" onSearchChange={() => undefined} totalEntries={logs.length} />
        <ArchiveTable logs={logs} />
      </div>
    </main>
  );
}
