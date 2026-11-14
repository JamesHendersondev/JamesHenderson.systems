import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { SectionHeader, StatusBeacon } from '@/components/ui';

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

const SignalOscilloscope = () => {
  const t = useTranslations('contact.hero');

  return (
    <div className="relative flex h-32 w-full flex-col justify-between rounded-2xl border border-white/10 bg-black/80 p-4 font-mono shadow-inner">
      <div className="flex items-center justify-between text-[10px] text-text-dim">
        <span>{t('carrierFrequency')}</span>
        <span className="flex items-center gap-1.5 text-primary-signal">
          <StatusBeacon variant="primary" size="sm" pulse />
          {t('carrierLock')}
        </span>
      </div>

      <div className="relative flex h-14 w-full items-center justify-center overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 30 Q50 5 100 30 T200 30 T300 30 T400 30"
            fill="none"
            stroke="#2E5BFF"
            strokeWidth="1.5"
            opacity="0.8"
          />
          <circle cx="200" cy="30" r="4" fill="#2E5BFF" className="animate-ping" />
          <circle cx="200" cy="30" r="3" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="flex justify-between text-[9px] text-text-dim">
        <span>{t('gain')}</span>
        <span>{t('sampling')}</span>
      </div>
    </div>
  );
};

export const ContactHero = () => {
  const t = useTranslations('contact.hero');

  return (
    <section
      id="contact-hero"
      aria-label="Deployment Initiation Overview and Carrier Telemetry"
      className="relative flex w-full flex-col gap-10 overflow-hidden rounded-3xl border border-white/10 bg-black p-6 sm:p-10 lg:p-14 shadow-2xl"
    >
      <BlueprintGrid />

      <Stagger trigger="mount" className="relative z-10 flex flex-col gap-8">
        <SectionHeader
          align="center"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-zinc-400 font-mono tracking-wider"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <StaggerItem variant="rise" className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-semibold text-primary-signal uppercase">
                {t('terminalHeader')}
              </span>
              <span className="font-bold text-status-success uppercase">{t('statusOnline')}</span>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/2 p-5 font-mono shadow-inner">
              <TelemetryRow label={t('commitsLabel')} value="1,204" />
              <TelemetryRow label={t('latencyLabel')} value="12MS" />
              <TelemetryRow label={t('alignmentLabel')} value="100%" />
              <TelemetryRow label={t('nodeStatusLabel')} value="ONLINE" isSuccess />
            </div>
          </StaggerItem>

          <StaggerItem variant="rise" className="lg:col-span-5">
            <SignalOscilloscope />
          </StaggerItem>
        </div>
      </Stagger>
    </section>
  );
};
