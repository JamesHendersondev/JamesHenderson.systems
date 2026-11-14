import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ArchiveDirectoryView, getSystemLogs } from '@/features/archive';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'archive.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
};

const ArchiveDirectoryPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const logs = getSystemLogs(locale);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <ArchiveDirectoryView logs={logs} />
      </div>
    </main>
  );
};

export default ArchiveDirectoryPage;
