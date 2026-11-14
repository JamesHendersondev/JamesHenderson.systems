import { ContactForm, ContactHero } from '@/features/contact';

export const metadata = {
  title: 'Deployment Initiation | Secure Contact Handshake',
  description: 'Establish a secure cryptographic handshake with James Armstrong.',
};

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
