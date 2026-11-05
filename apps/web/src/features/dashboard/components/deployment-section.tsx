'use client';

import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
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

        <StaggerItem
          variant="rise"
          className="rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-10">
              <span className="font-mono text-xs uppercase text-text-dim">
                TELEMETRY_FEED_STANDBY
              </span>
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <span className="font-mono text-xs uppercase text-text-dim">
                HANDSHAKE_TERMINAL_STANDBY
              </span>
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
