'use client';

import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import { MOTION_EASE, Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AiCommitPipeline = () => {
  const t = useTranslations('aiCommit.pipeline');

  return (
    <section
      id="ai-commit-pipeline"
      aria-label="AI Commit Gen Linter and Git Integration Pipeline"
      className="relative flex w-full flex-col gap-8 sm:gap-10 rounded-3xl border border-white/10 bg-black p-4 sm:p-10 lg:p-16"
    >
      <Stagger trigger="view" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeader
          title={t('header.title')}
          titleClassName="text-[clamp(1.2rem,5.4vw,2.5rem)] sm:text-6xl wrap-anywhere"
          subtitle={t('header.subtitle')}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Tree-Lock Card */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#2E5BFF"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-bold text-primary-signal uppercase text-[11px]">
                  {t('treeLock.tag')}
                </span>
                <StatusBeacon variant="primary" size="sm" pulse />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('treeLock.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-400">
                  {t('treeLock.desc')}
                </p>
              </div>
              <div className="border-t border-white/5 pt-2 text-[10px] text-zinc-500">
                ATOMIC: git.getWriteTree() SHA VERIFICATION
              </div>
            </AnimatedBorder>
          </StaggerItem>

          {/* Linter Card */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#10B981"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-bold text-status-success uppercase text-[11px]">
                  {t('linter.tag')}
                </span>
                <StatusBeacon variant="success" size="sm" pulse />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('linter.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-400">
                  {t('linter.desc')}
                </p>
              </div>
              <div className="border-t border-white/5 pt-2 text-[10px] text-status-success">
                AUTOMATED: wrapDescription(text, 72)
              </div>
            </AnimatedBorder>
          </StaggerItem>

          {/* Hook Card */}
          <StaggerItem variant="rise">
            <AnimatedBorder
              duration={5}
              color="#ffffff"
              className="w-full h-full"
              contentClassName="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-bold text-white uppercase text-[11px]">{t('hook.tag')}</span>
                <StatusBeacon variant="warning" size="sm" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h4 className="font-clash text-lg font-bold uppercase text-white tracking-wide wrap-anywhere">
                  {t('hook.title')}
                </h4>
                <p className="font-sans text-xs leading-relaxed text-zinc-400">{t('hook.desc')}</p>
              </div>
              <div className="border-t border-white/5 pt-2 text-[10px] text-zinc-500">
                INTEGRATION: prepare-commit-msg
              </div>
            </AnimatedBorder>
          </StaggerItem>
        </div>

        {/* Global CLI Shell Install Strip */}
        <StaggerItem variant="fade">
          <m.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.15, ease: MOTION_EASE }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-black p-5 font-mono text-xs shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-primary-signal font-bold">[ QUICK_START ]</span>
              <span className="text-zinc-300">
                git clone && pnpm install && pnpm build && pnpm -g link
              </span>
            </div>
            <span className="rounded bg-primary-signal/15 px-3 py-1 text-primary-signal font-bold self-start sm:self-auto">
              aic --all
            </span>
          </m.div>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
