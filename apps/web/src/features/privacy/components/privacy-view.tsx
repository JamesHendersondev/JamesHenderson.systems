'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import {
  AnimatedBorder,
  BreakableHeading,
  Button,
  SectionHeader,
  StatusBeacon,
} from '@/components/ui';
import { Link } from '@/i18n/navigation';

export const PrivacyView = () => {
  const t = useTranslations('privacy');
  const processorItems = t.raw('processors.items') as readonly string[];

  return (
    <section
      id="privacy-notice"
      aria-label="Privacy Notice and Data Governance"
      className="relative flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-black p-5 sm:p-10 lg:p-14"
    >
      <Stagger trigger="mount" className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <SectionHeader
            title={t('header.title')}
            subtitle={t('header.subtitle')}
            className="pb-0 sm:pb-0"
          />
          <div className="flex items-center gap-2 font-mono text-xs text-text-dim">
            <StatusBeacon variant="success" size="sm" pulse />
            <span>{t('header.updated')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="h-full"
              contentClassName="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="font-bold text-primary-signal uppercase wrap-anywhere">
                <BreakableHeading text={t('controller.tag')} />
              </span>
              <h3 className="font-clash text-xl font-bold uppercase text-white">
                {t('controller.title')}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-zinc-300">
                {t('controller.body')}
              </p>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="h-full"
              contentClassName="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="font-bold text-primary-signal uppercase wrap-anywhere">
                <BreakableHeading text={t('collection.tag')} />
              </span>
              <h3 className="font-clash text-xl font-bold uppercase text-white">
                {t('collection.title')}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-zinc-300">
                {t('collection.body')}
              </p>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#38BDF8"
              className="h-full"
              contentClassName="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="font-bold text-primary-signal uppercase wrap-anywhere">
                <BreakableHeading text={t('processors.tag')} />
              </span>
              <h3 className="font-clash text-xl font-bold uppercase text-white">
                {t('processors.title')}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-zinc-300">
                {t('processors.body')}
              </p>
              <ul className="flex flex-col gap-2 font-sans text-xs text-zinc-300">
                {processorItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary-signal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="h-full"
              contentClassName="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
            >
              <span className="font-bold text-status-success uppercase wrap-anywhere">
                <BreakableHeading text={t('retention.tag')} />
              </span>
              <h3 className="font-clash text-xl font-bold uppercase text-white">
                {t('retention.title')}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-zinc-300">
                {t('retention.body')}
              </p>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        <StaggerItem variant="fade" className="pt-2">
          <Button variant="secondary" size="md" asChild>
            <Link href="/">{t('returnHome')}</Link>
          </Button>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
