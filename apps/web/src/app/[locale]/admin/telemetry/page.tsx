import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AdminHeader, AdminNavTabs, AdminTelemetryPanel } from '@/features/admin';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'admin.telemetry' });
  return { title: t('title'), robots: { index: false, follow: false } };
};

const AdminTelemetryPage = () => (
  <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
      <AdminHeader />
      <AdminNavTabs />
      <AdminTelemetryPanel />
    </div>
  </main>
);

export default AdminTelemetryPage;
