import { StatusBeacon } from '@/components/ui';

export const ContactHero = () => {
  return (
    <section
      id="contact-hero"
      aria-label="Deployment Initiation and Handshake Bay"
      className="relative flex min-h-96 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-14 shadow-2xl"
    >
      <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
        <span>[ CALLSIGN: JAMES_ARMSTRONG ] {'//'} [ STATUS: INITIATING_LINK ]</span>
        <StatusBeacon variant="primary" size="sm" pulse />
      </div>

      <div className="flex flex-col gap-3 py-8">
        <span className="font-mono text-xs font-bold text-primary-signal uppercase tracking-widest">
          {'//'} LIVE_RENDER_PROBE: ACTIVE
        </span>
        <h1 className="font-clash text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
          HELLO_WORLD {'//'} DEPLOYMENT
        </h1>
        <p className="max-w-xl font-sans text-xs leading-relaxed text-zinc-400 sm:text-sm">
          Standalone contact handshake node initialized. Ready for telemetry and carrier frequency
          integration.
        </p>
      </div>
    </section>
  );
};
