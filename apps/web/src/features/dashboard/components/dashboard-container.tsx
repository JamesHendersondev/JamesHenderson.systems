import * as React from 'react';
import { Reveal } from '@/components/motion-primitives';

export interface DashboardContainerProps {
  readonly children: React.ReactNode;
}

export const DashboardContainer = ({ children }: DashboardContainerProps) => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-black pt-24 pb-24 text-text-high sm:pt-28 md:pt-32 lg:pb-32">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 sm:px-6 md:gap-32">
        {React.Children.map(children, (child, index) => {
          if (index === 0 || !React.isValidElement(child)) return child;
          return (
            <Reveal className="w-full" y={20}>
              {child}
            </Reveal>
          );
        })}
      </div>
    </main>
  );
};
