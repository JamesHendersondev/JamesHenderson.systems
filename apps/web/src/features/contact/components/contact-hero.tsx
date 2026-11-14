import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader } from '@/components/ui';

const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
  />
);

interface TelemetryRowProps {
  readonly label: string;
  readonly value: string;
  readonly isSuccess?: boolean;
}

const TelemetryRow = ({ label, value, isSuccess = false }: TelemetryRowProps) => (
  <div className="flex items-center justify-between gap-2 font-mono text-xs">
    <span className="truncate text-text-muted">{label}</span>
    <span aria-hidden="true" className="mx-2 h-px flex-1 border-b border-dotted border-zinc-700" />
    <span
      className={
        isSuccess ? 'shrink-0 font-bold text-status-success' : 'shrink-0 font-medium text-text-high'
      }
    >
      [ {value} ]
    </span>
  </div>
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold text-primary-signal uppercase">
                [ SYSTEM_TELEMETRY ]
              </span>
              <span className="font-bold text-status-success uppercase">[ ONLINE ]</span>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/2 p-5 font-mono shadow-inner">
              <TelemetryRow label="GITHUB_COMMITS_YTD" value="1,204" />
              <TelemetryRow label="AVG_RESPONSE_TIME" value="12MS" />
              <TelemetryRow label="STACK_ALIGNMENT" value="100%" />
              <TelemetryRow label="NODE_STATUS" value="ONLINE" isSuccess />
            </div>
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
