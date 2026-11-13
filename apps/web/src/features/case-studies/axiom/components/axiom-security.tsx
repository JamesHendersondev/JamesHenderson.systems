'use client';

import { useTranslations } from 'next-intl';

export const AxiomSecuritySection = () => {
  const t = useTranslations('axiom.security');

  return (
    <section
      id="axiom-security"
      aria-label="Axiom Cryptographic Security Boundary"
      className="relative flex w-full flex-col gap-12 pt-8"
    >
      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(46,91,255,0.6)_30%,rgba(46,91,255,0.6)_70%,transparent)] shadow-[0_0_12px_rgba(46,91,255,0.4)]" />
        <span className="absolute bg-black px-4 font-mono text-xs font-semibold tracking-wider text-primary-signal uppercase">
          [ {t('boundaryTag')} ]
        </span>
      </div>
    </section>
  );
};
