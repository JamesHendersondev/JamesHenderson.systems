import { CreateContactRequestSchema } from '@acme/contracts';
import * as React from 'react';
import { AnimatedBorder, HoldButton, Input, StatusBeacon } from '@/components/ui';

export const ContactForm = () => {
  const [identifier, setIdentifier] = React.useState<string>('');
  const [returnAddress, setReturnAddress] = React.useState<string>('');
  const [encryptedPayload, setEncryptedPayload] = React.useState<string>('');
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [isSecured, setIsSecured] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);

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
        <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
          <span className="font-bold text-white uppercase tracking-wider">
            {'//'} HANDSHAKE_TRANSMISSION_BAY
          </span>
          <span className="flex items-center gap-2 text-primary-signal font-semibold">
            <StatusBeacon variant="primary" size="sm" pulse />[ 1.5S CAPACITIVE LOCK ]
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <Input
            label="IDENTIFIER [ NAME / ORG ]"
            placeholder=">_ ENTER_CALLSIGN..."
            value={identifier}
            disabled={isSecured || isSubmitting}
            error={formErrors.identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <Input
            type="email"
            label="RETURN_ADDRESS [ EMAIL ]"
            placeholder=">_ AGENT@ORGANIZATION.COM..."
            value={returnAddress}
            disabled={isSecured || isSubmitting}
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
              disabled={isSecured || isSubmitting}
              placeholder=">_ INPUT_MISSION_BRIEFING..."
              onChange={(e) => setEncryptedPayload(e.target.value)}
              className="w-full resize-none rounded-lg border border-white/10 bg-black px-3.5 py-3 text-sm text-text-high placeholder:text-text-dim transition-colors focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal disabled:cursor-not-allowed disabled:opacity-40"
            />
          </div>
        </div>

        <div className="pt-2">
          <HoldButton
            onComplete={() => setIsSecured(true)}
            disabled={!isFormValid || isSecured || isSubmitting}
            holdDurationMs={1500}
            primaryLabel={isSecured ? '[ SECURED ] HANDSHAKE COMPLETED' : '[ EXECUTE_HANDSHAKE ]'}
            subLabel={
              isSecured
                ? '// MUTUAL_CONNECTION_CONFIRMED'
                : !isFormValid
                  ? '// COMPLETE REQUIRED FIELDS'
                  : '// HOLD TO EXECUTE (1.5S)'
            }
          />
        </div>
      </AnimatedBorder>
    </section>
  );
};
