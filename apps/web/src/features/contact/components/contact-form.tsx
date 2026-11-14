import * as React from 'react';
import { AnimatedBorder, Input } from '@/components/ui';

export const ContactForm = () => {
  const [identifier, setIdentifier] = React.useState<string>('');
  const [returnAddress, setReturnAddress] = React.useState<string>('');

  return (
    <section
      id="contact-form-section"
      aria-label="Secure Handshake Transmission Bay"
      className="relative flex w-full flex-col gap-10"
    >
      <AnimatedBorder
        duration={5}
        color="#2E5BFF"
        className="w-full"
        contentClassName="relative flex flex-col gap-8 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
      >
        <div className="flex flex-col gap-6">
          <Input
            label="IDENTIFIER [ NAME / ORG ]"
            placeholder=">_ ENTER_CALLSIGN..."
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <Input
            type="email"
            label="RETURN_ADDRESS [ EMAIL ]"
            placeholder=">_ AGENT@ORGANIZATION.COM..."
            value={returnAddress}
            onChange={(e) => setReturnAddress(e.target.value)}
          />
        </div>
      </AnimatedBorder>
    </section>
  );
};
