import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getSystemLogs, SystemLogReader } from '@/features/archive';
import { routing } from '@/i18n/routing';
import { getScopedMessages } from '@/i18n/scoped-messages';

interface SystemLogPageProps {
  readonly params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export const generateStaticParams = () => {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of routing.locales) {
    for (const log of getSystemLogs(locale)) {
      params.push({ locale, slug: log.slug });
    }
  }

  return params;
};

export const generateMetadata = async ({ params }: SystemLogPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  const log = getSystemLogs(locale).find((item) => item.slug === slug);

  if (!log) {
    return {
      title: 'Log Not Found',
    };
  }

  return {
    title: `${log.hexId} // ${log.title}`,
    description: log.summary,
  };
};

const SystemLogPage = async ({ params }: SystemLogPageProps) => {
  const { locale, slug } = await params;
  const log = getSystemLogs(locale).find((item) => item.slug === slug);

  if (!log) {
    notFound();
  }

  const messages = await getScopedMessages(locale, ['archive']);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <main className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
        <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col">
          <SystemLogReader log={log} />
        </div>
      </main>
    </NextIntlClientProvider>
  );
};

export default SystemLogPage;
