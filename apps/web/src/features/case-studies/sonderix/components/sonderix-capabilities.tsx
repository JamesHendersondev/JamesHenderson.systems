'use client';

import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type * as React from 'react';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';

const STACK_CHIPS = ['Express', 'PostgreSQL', 'Redis', 'Stripe', 'Prisma'] as const;

interface CapabilityCardProps {
  readonly title: string;
  readonly items: readonly string[];
  readonly highlighted?: boolean;
  readonly children?: React.ReactNode;
}

const CapabilityCard = ({ title, items, highlighted = false, children }: CapabilityCardProps) => (
  <StaggerItem variant="rise" className="flex h-full w-full min-w-0">
    <m.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className={`relative flex min-h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border bg-black p-6 shadow-2xl transition-colors duration-200 ${
        highlighted
          ? 'border-primary-signal/70 shadow-[0_0_24px_rgba(77,115,255,0.15)]'
          : 'border-white/10 hover:border-white/20'
      }`}
    >
      <div className="relative z-10 flex flex-col gap-4">
        <span className="font-mono text-xs font-semibold text-white uppercase tracking-wider">
          {'//'} {title}
        </span>
        <ul className="flex flex-col gap-1.5 font-sans text-xs text-zinc-300">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="size-1 shrink-0 rounded-full bg-primary-signal" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </m.article>
  </StaggerItem>
);

const CsrfCodeBackdrop = () => (
  <pre
    aria-hidden="true"
    className="pointer-events-none absolute right-2 bottom-2 z-0 select-none font-mono text-xs leading-tight text-zinc-500 opacity-15"
  >
    {`import { doubleCsrf } from 'csrf-csrf';
const { doubleCsrfProtection } = doubleCsrf({
  getSecret: () => env.REFRESH_TOKEN_PEPPER,
  cookieName: '_csrf',
  cookieOptions: {
    httpOnly: true,
    sameSite: env.COOKIE_SAMESITE,
  },
});`}
  </pre>
);

export const SonderixCapabilitiesSection = () => {
  const t = useTranslations('sonderix.capabilities');
  const authItems = t.raw('cards.auth.items') as readonly string[];
  const stripeItems = t.raw('cards.stripe.items') as readonly string[];
  const redisItems = t.raw('cards.redis.items') as readonly string[];
  const telemetryItems = t.raw('cards.telemetry.items') as readonly string[];

  return (
    <section
      id="sonderix-capabilities"
      aria-label="Sonderix System Capabilities"
      className="relative flex w-full flex-col gap-12 rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-16"
    >
      <Stagger
        trigger="view"
        className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16"
      >
        <StaggerItem variant="slide" className="flex min-w-0 flex-col gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs font-semibold text-primary-signal uppercase tracking-widest">
              [ {t('eyebrow')} ]
            </span>
            <h2 className="font-clash text-4xl font-bold leading-none text-white uppercase sm:text-6xl">
              {t('titleLine1')}
              <span className="sr-only"> </span>
              <br />
              {t('titleLine2')}
              <span className="sr-only"> </span>
              <br />
              {t('titleLine3')}
            </h2>
          </div>

          <p className="font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t('description')}
          </p>

          <div className="flex flex-wrap gap-2">
            {STACK_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-md border border-white/10 bg-black px-3 py-1.5 font-mono text-xs text-white uppercase tracking-wider transition-colors hover:border-primary-signal/50"
              >
                {chip}
              </span>
            ))}
          </div>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <CapabilityCard title={t('cards.auth.title')} items={authItems} highlighted>
            <CsrfCodeBackdrop />
            <div className="relative z-10 ml-auto mt-4 size-36 sm:size-40">
              <Image
                src="/images/case-studies/sonderix/auth-cube.png"
                alt="Secure Auth Padlock Cube"
                fill
                sizes="160px"
                className="object-contain"
              />
            </div>
          </CapabilityCard>

          <CapabilityCard title={t('cards.stripe.title')} items={stripeItems}>
            <div className="relative z-10 mx-auto mt-4 h-36 w-full max-w-56">
              <Image
                src="/images/case-studies/sonderix/stripe-monitor.png"
                alt="Stripe Billing Engine Telemetry Monitor"
                fill
                sizes="224px"
                className="object-contain"
              />
            </div>
          </CapabilityCard>

          <CapabilityCard title={t('cards.redis.title')} items={redisItems}>
            <div className="relative z-10 mx-auto mt-4 h-40 w-full max-w-60">
              <Image
                src="/images/case-studies/sonderix/redis-chip.png"
                alt="Redis Transactional Outbox Circuit Chip"
                fill
                sizes="240px"
                className="object-contain"
              />
            </div>
          </CapabilityCard>

          <CapabilityCard title={t('cards.telemetry.title')} items={telemetryItems}>
            <div className="relative z-10 mx-auto mt-4 h-36 w-full max-w-48">
              <Image
                src="/images/case-studies/sonderix/telemetry-unit.png"
                alt="OpenTelemetry System Logging Unit"
                fill
                sizes="192px"
                className="object-contain"
              />
            </div>
          </CapabilityCard>
        </div>
      </Stagger>
    </section>
  );
};
