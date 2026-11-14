import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ContactForm, ContactHero } from '@/features/contact';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    title: `Contact | ${t('title')}`,
    description: t('description'),
  };
}

const ContactPage = () => {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 sm:gap-16">
        <ContactHero />
        <ContactForm />
      </div>
    </main>
  );
};

export default ContactPage;
