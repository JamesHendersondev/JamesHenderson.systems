'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

interface TopologyNodeProps {
  readonly tag: string;
  readonly title: string;
  readonly desc: string;
  readonly status?: string;
  readonly accentColor?: string;
}

const TopologyNode = ({
  tag,
  title,
  desc,
  status = 'NOMINAL',
  accentColor = '#4D73FF',
}: TopologyNodeProps) => (
  <StaggerItem variant="rise" className="flex h-full w-full min-w-0">
    <m.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: MOTION_EASE }}
      className="flex w-full min-w-0"
    >
      <AnimatedBorder
        duration={5}
        color={accentColor}
        className="w-full"
        contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-5 sm:p-6 font-mono text-xs shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span className="min-w-0 font-bold text-primary-signal uppercase text-xs wrap-anywhere">
            <BreakableHeading text={tag} />
          </span>
          <span className="flex shrink-0 items-center gap-2.5 text-status-success font-semibold text-xs">
            <StatusBeacon variant="success" size="sm" pulse />
            {status}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
            {title}
          </h4>
          <p className="font-sans text-xs leading-relaxed text-zinc-300">{desc}</p>
        </div>

        <div className="border-t border-white/5 pt-2 text-xs text-zinc-400">
          BOUNDARY_ISOLATION: ENFORCED
        </div>
      </AnimatedBorder>
    </m.div>
  </StaggerItem>
);

export const SubstrateTopology = () => {
  const t = useTranslations('substrate.topology');

  return (
    <section
      id="substrate-topology"
      aria-label="Substrate Monorepo Architecture and Edge Topology"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <StaggerItem variant="rise" className="w-full max-w-3xl self-center">
          <div className="flex flex-col gap-3 rounded-2xl border border-primary-signal/50 bg-primary-signal/5 p-5 sm:p-7 font-mono text-xs shadow-[0_0_30px_rgba(77,115,255,0.2)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary-signal/20 pb-3">
              <span className="font-bold text-primary-signal uppercase">{t('ingress.tag')}</span>
              <span className="text-xs text-zinc-300">{'[ ANYCAST_ROUTING // TLS_1.3 ]'}</span>
            </div>
            <h3 className="font-clash text-xl sm:text-2xl font-extrabold uppercase text-white wrap-anywhere">
              {t('ingress.title')}
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-zinc-300">
              {t('ingress.desc')}
            </p>
          </div>
        </StaggerItem>

        <div aria-hidden="true" className="relative flex flex-col items-center">
          <div className="h-6 w-px bg-primary-signal/60 shadow-[0_0_8px_#4d73ff]" />
          <div className="hidden lg:block h-px w-full max-w-3xl bg-primary-signal/60" />
          <div className="hidden lg:flex w-full max-w-3xl justify-between px-8 sm:px-24">
            <div className="h-6 w-px bg-primary-signal/60" />
            <div className="h-6 w-px bg-primary-signal/60" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <TopologyNode
            tag={t('webApp.tag')}
            title={t('webApp.title')}
            desc={t('webApp.desc')}
            accentColor="#4D73FF"
          />
          <TopologyNode
            tag={t('edgeApi.tag')}
            title={t('edgeApi.title')}
            desc={t('edgeApi.desc')}
            accentColor="#38BDF8"
          />
        </div>

        <div aria-hidden="true" className="relative flex flex-col items-center">
          <div className="h-6 w-px bg-white/20" />
          <div className="hidden lg:block h-px w-full max-w-4xl bg-white/20" />
          <div className="hidden lg:flex w-full max-w-4xl justify-between px-6 sm:px-16">
            <div className="h-6 w-px bg-white/20" />
            <div className="h-6 w-px bg-white/20" />
            <div className="h-6 w-px bg-white/20" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <TopologyNode
            tag={t('contracts.tag')}
            title={t('contracts.title')}
            desc={t('contracts.desc')}
            accentColor="#ffffff"
          />
          <TopologyNode
            tag={t('db.tag')}
            title={t('db.title')}
            desc={t('db.desc')}
            accentColor="#10B981"
          />
          <TopologyNode
            tag={t('utils.tag')}
            title={t('utils.title')}
            desc={t('utils.desc')}
            accentColor="#F59E0B"
          />
        </div>

        <StaggerItem variant="fade">
          <div className="flex items-center justify-center pt-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-status-success uppercase text-center wrap-anywhere">
              <BreakableHeading text={t('gateTag')} />
            </span>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
