import { CreateContactRequestSchema } from '@acme/contracts';
import * as React from 'react';
import { AnimatedBorder, Input } from '@/components/ui';

export const ContactForm = () => {
  const [identifier, setIdentifier] = React.useState<string>('');
  const [returnAddress, setReturnAddress] = React.useState<string>('');
  const [encryptedPayload, setEncryptedPayload] = React.useState<string>('');
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});

  const isFormValid = React.useMemo(() => {
    return CreateContactRequestSchema.safeParse({
      identifier,
      returnAddress,
      encryptedPayload,
    }).success;
  }, [identifier, returnAddress, encryptedPayload]);

  const handleValidation = React.useCallback(() => {
    const result = CreateContactRequestSchema.safeParse({
      identifier,
      returnAddress,
      encryptedPayload,
    });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0];
        if (typeof path === 'string') fieldErrors[path] = issue.message;
      }
      setFormErrors(fieldErrors);
      return false;
    }
    setFormErrors({});
    return true;
  }, [identifier, returnAddress, encryptedPayload]);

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
            error={formErrors.identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <Input
            type="email"
            label="RETURN_ADDRESS [ EMAIL ]"
            placeholder=">_ AGENT@ORGANIZATION.COM..."
            value={returnAddress}
            error={formErrors.returnAddress}
            onChange={(e) => setReturnAddress(e.target.value)}
          />

          <div className="flex flex-col gap-1.5 font-mono text-xs">
            <label htmlFor="encrypted-payload-input" className="text-text-muted">
              &gt; ENCRYPTED_PAYLOAD [ MISSION_BRIEF ]:
            </label>
            <textarea
              id="encrypted-payload-input"
              rows={4}
              value={encryptedPayload}
              placeholder=">_ INPUT_MISSION_BRIEFING..."
              onChange={(e) => setEncryptedPayload(e.target.value)}
              className="w-full resize-none rounded-lg border border-white/10 bg-black px-3.5 py-3 text-sm text-text-high placeholder:text-text-dim transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal"
            />
            {formErrors.encryptedPayload && (
              <span role="alert" className="text-[11px] font-semibold text-status-error">
                [ ERROR: {formErrors.encryptedPayload.toUpperCase()} ]
              </span>
            )}
          </div>
        </div>
      </AnimatedBorder>
    </section>
  );
};
