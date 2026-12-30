import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import {
  SonderixArchitectureSection,
  SonderixCapabilitiesSection,
  SonderixHero,
  SonderixIdempotencySection,
  SonderixOutboxSection,
  SonderixResilienceSection,
  SonderixSecuritySection,
} from '@/features/case-studies/sonderix/index';
import { getScopedMessages } from '@/i18n/scoped-messages';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'sonderix.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
};

const SonderixPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const messages = await getScopedMessages(locale, ['sonderix']);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <main className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
        <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-16">
          <SonderixHero />
          <SonderixCapabilitiesSection />
          <SonderixOutboxSection />
          <SonderixIdempotencySection />
          <SonderixSecuritySection />
          <SonderixResilienceSection />
          <SonderixArchitectureSection />
        </div>
      </main>
    </NextIntlClientProvider>
  );
};

export default SonderixPage;
