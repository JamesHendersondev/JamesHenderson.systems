import { NextIntlClientProvider } from 'next-intl';
import { AdminAuthGuard } from '@/features/admin/components/admin-auth-guard';
import { getScopedMessages } from '@/i18n/scoped-messages';

interface AdminLayoutProps {
  readonly children: React.ReactNode;
  readonly params: Promise<{ locale: string }>;
}

const AdminLayout = async ({ children, params }: AdminLayoutProps) => {
  const { locale } = await params;
  const messages = await getScopedMessages(locale, ['admin']);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AdminAuthGuard>{children}</AdminAuthGuard>
    </NextIntlClientProvider>
  );
};

export default AdminLayout;
