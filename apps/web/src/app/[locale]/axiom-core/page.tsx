import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import {
  AxiomHero,
  AxiomMotherboardSection,
  AxiomSecuritySection,
  AxiomTelemetrySection,
  AxiomThesisSection,
} from '@/features/case-studies/axiom/index';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'axiom.meta' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

const AxiomCorePage = () => {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 sm:gap-20">
        <AxiomHero />
        <AxiomThesisSection />
        <AxiomMotherboardSection />
        <AxiomSecuritySection />
        <AxiomTelemetrySection />
      </div>
    </main>
  );
};

export default AxiomCorePage;
AxiomCorePage;
