'use client';

import { Stagger } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui/section-header';

export const DeploymentInitiationSection = () => {
  return (
    <section
      id="deployment-initiation"
      aria-label="Deployment Initiation and Handshake"
      className="relative flex w-full flex-col gap-10"
    >
      <Stagger trigger="view" className="flex flex-col gap-10">
        <SectionHeader
          align="center"
          title="DEPLOYMENT_INITIATION"
          subtitle="[ PROTOCOL: SECURE_HANDSHAKE ] [ STATUS: AWAITING_PAYLOAD ]"
          subtitleClassName="text-text-dim font-mono"
        />

        <div className="font-mono text-sm text-primary-signal text-center uppercase tracking-widest">
          [ CONSOLE_INITIALIZING... ]
        </div>
      </Stagger>
    </section>
  );
};
