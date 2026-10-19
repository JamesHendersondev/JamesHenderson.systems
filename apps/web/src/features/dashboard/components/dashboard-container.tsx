import type * as React from 'react';

export interface DashboardContainerProps {
  readonly children: React.ReactNode;
}

export const DashboardContainer = ({ children }: DashboardContainerProps) => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-surface-base text-text-high pt-6 pb-24 md:pt-28 md:pb-32 lg:pt-8 lg:pb-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 sm:px-6 md:gap-32">
        {children}
      </div>
    </main>
  );
};
