import { NextIntlClientProvider } from 'next-intl';
import {
  ArsenalSection,
  DashboardContainer,
  DeploymentInitiationSection,
  EngineerSection,
  HeroSection,
  ProductionEngineSection,
  ProofOfBuildSection,
} from '@/features/dashboard';
import { getScopedMessages } from '@/i18n/scoped-messages';

const HomePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const messages = await getScopedMessages(locale, ['landing', 'site']);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <DashboardContainer>
        <HeroSection />
        <ArsenalSection />
        <ProofOfBuildSection />
        <ProductionEngineSection />
        <EngineerSection />
        <DeploymentInitiationSection />
      </DashboardContainer>
    </NextIntlClientProvider>
  );
};

export default HomePage;
