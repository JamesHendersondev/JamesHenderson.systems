'use client';

import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui/section-header';

interface TelemetryRowProps {
  readonly label: string;
  readonly value: string;
  readonly isSuccess?: boolean;
}

const TelemetryRow = ({ label, value, isSuccess = false }: TelemetryRowProps) => (
  <div className="flex items-center justify-between gap-2 font-mono text-xs">
    <span className="truncate text-text-muted">{label}</span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-800" />
    <span
      className={
        isSuccess ? 'shrink-0 font-bold text-status-success' : 'shrink-0 font-medium text-text-high'
      }
    >
      [ {value} ]
    </span>
  </div>
);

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
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-primary-signal uppercase">
                    [SYSTEM_TELEMETRY]
                  </span>
                  <span className="font-bold text-status-success uppercase">[ ONLINE ]</span>
                </div>
                <div className="flex flex-col gap-4">
                  <TelemetryRow label="GITHUB_COMMITS_YTD" value="1,204" />
                  <TelemetryRow label="AVG_RESPONSE_TIME" value="12MS" />
                  <TelemetryRow label="STACK_ALIGNMENT" value="100%" />
                  <TelemetryRow label="NODE_STATUS" value="ONLINE" isSuccess />
                </div>
              </div>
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
