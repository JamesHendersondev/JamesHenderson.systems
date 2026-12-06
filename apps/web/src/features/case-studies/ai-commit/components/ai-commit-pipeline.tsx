'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, BreakableHeading, SectionHeader, StatusBeacon } from '@/components/ui';

export const AiCommitPipeline = () => {
  const t = useTranslations('aiCommit.pipeline');

  return (
    <section
      id="ai-commit-pipeline"
      aria-label="AI Commit Gen Linter and Git Integration Pipeline"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader title={t('header.title')} subtitle={t('header.subtitle')} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem variant="rise" className="min-w-0">
            <AnimatedBorder
              duration={5}
              color="#4D73FF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <span className="font-bold text-primary-signal uppercase text-xs wrap-anywhere">
                  <BreakableHeading text={t('treeLock.tag')} />
                </span>
                <StatusBeacon variant="primary" size="sm" pulse />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('treeLock.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-300">
                  {t('treeLock.desc')}
                </p>
              </div>
              <div className="border-t border-white/5 pt-2 text-xs text-zinc-400">
                ATOMIC: git.getWriteTree() SHA VERIFICATION
              </div>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise" className="min-w-0">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <span className="font-bold text-status-success uppercase text-xs wrap-anywhere">
                  <BreakableHeading text={t('linter.tag')} />
                </span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('linter.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-300">
                  {t('linter.desc')}
                </p>
              </div>
              <div className="border-t border-white/5 pt-2 text-xs text-status-success">
                AUTOMATED: wrapDescription(text, 72)
              </div>
            </AnimatedBorder>
          </StaggerItem>

          <StaggerItem variant="rise" className="min-w-0">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <span className="font-bold text-white uppercase text-xs wrap-anywhere">
                  <BreakableHeading text={t('hook.tag')} />
                </span>
                <StatusBeacon variant="warning" size="sm" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('hook.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-300">{t('hook.desc')}</p>
              </div>
              <div className="border-t border-white/5 pt-2 text-xs text-zinc-400">
                INTEGRATION: prepare-commit-msg
              </div>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        <StaggerItem variant="fade">
          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs shadow-2xl"
          >
            <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span className="shrink-0 text-primary-signal font-bold">[ VERIFIED_INSTALL ]</span>
              <span className="min-w-0 text-zinc-300 break-all">
                git clone https://github.com/JamesHendersondev/ai-commit-generator.git &amp;&amp; cd
                ai-commit-generator &amp;&amp; pnpm install &amp;&amp; pnpm build &amp;&amp; pnpm
                link --global
              </span>
            </div>
            <a
              href="https://github.com/JamesHendersondev/ai-commit-generator"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 whitespace-nowrap rounded bg-primary-signal/15 px-3 py-1.5 text-primary-signal font-bold self-start sm:self-auto hover:bg-primary-signal hover:text-white transition-colors"
            >
              ai-commit --all ↗
            </a>
          </m.div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
