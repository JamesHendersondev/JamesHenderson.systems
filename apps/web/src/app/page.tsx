'use client';

import { DashboardContainer } from '@/features/dashboard';

const HomePage = () => {
  return (
    <DashboardContainer>
      <section
        id="biometric-overview"
        className="flex min-h-[40vh] w-full flex-col items-center justify-center rounded-2xl border border-border-default bg-surface-card p-8 text-center font-mono"
      >
        <span className="text-xs uppercase tracking-widest text-primary-signal">
          [ SECTION_01: SHELL_MOUNTED ]
        </span>
        <h1 className="mt-4 font-syne text-2xl font-bold tracking-tight text-text-high sm:text-4xl">
          COMMAND_CENTER_INITIALIZED
        </h1>
        <p className="mt-2 text-xs text-text-muted">
          Dashboard container active. Ready for Section 01: Biometric Overview.
        </p>
      </section>
    </DashboardContainer>
  );
};

// NOTHING YET

export default HomePage;
