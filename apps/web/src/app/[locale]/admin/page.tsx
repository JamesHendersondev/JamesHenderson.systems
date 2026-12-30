import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AdminHeader, AdminNavTabs, AdminOverview } from '@/features/admin';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'admin.meta' });

  return {
    title: t('title'),
    description: t('description'),
    robots: {
      index: false,
      follow: false,
    },
  };
};

const AdminPage = () => {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-10">
        <AdminHeader />
        <AdminNavTabs />
        <AdminOverview />
      </div>
    </main>
  );
};

export default AdminPage;
