import type * as React from 'react';

export interface DashboardContainerProps {
  readonly children: React.ReactNode;
}

export const DashboardContainer = ({ children }: DashboardContainerProps) => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-surface-base text-text-high pt-24 pb-24 sm:pt-28 md:pt-32 lg:pb-32">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 sm:px-6 md:gap-32">
        {children}
      </div>
    </main>
  );
};
