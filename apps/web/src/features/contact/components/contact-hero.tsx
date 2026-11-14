// filepath: apps/web/src/features/contact/components/contact-hero.tsx
// new-lines: 20 (≤25: yes) | cumulative-file-lines: 39 | base-export: ContactHero

import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

export const ContactHero = () => {
  return (
    <section
      id="contact-hero"
      aria-label="Deployment Initiation and Handshake Bay"
      className="relative flex min-h-96 w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-14 shadow-2xl"
    >
      <BlueprintGrid />

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-8">
        <SectionHeader
          align="center"
          title="DEPLOYMENT_INITIATION"
          subtitle="[ PROTOCOL: SECURE_HANDSHAKE ] [ STATUS: AWAITING_PAYLOAD ]"
          subtitleClassName="text-zinc-400 font-mono tracking-wider"
        />

        <div className="flex items-center justify-between border-t border-white/5 pt-4 font-mono text-xs text-zinc-500">
          <span>[ CALLSIGN: JAMES_ARMSTRONG ] {'//'} [ STATUS: INITIATING_LINK ]</span>
          <StatusBeacon variant="primary" size="sm" pulse />
        </div>
      </Stagger>
    </section>
  );
};
