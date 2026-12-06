import * as React from 'react';
import { Reveal } from '@/components/providers/motion-primitives';

export interface DashboardContainerProps {
  readonly children: React.ReactNode;
}

export const DashboardContainer = ({ children }: DashboardContainerProps) => {
  const sections = React.Children.toArray(children);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-dvh w-full max-w-full flex-col items-center overflow-x-hidden bg-black pt-24 pb-[max(4rem,env(safe-area-inset-bottom))] text-text-high outline-none sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 lg:pb-32"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 sm:gap-20 sm:px-6 md:gap-24 lg:gap-28 lg:px-8 xl:gap-32">
        {sections.map((child, index) => {
          if (index === 0 || !React.isValidElement(child)) return child;
          return (
            <Reveal key={child.key ?? index} className="w-full max-w-full overflow-x-hidden" y={20}>
              {child}
            </Reveal>
          );
        })}
      </div>
    </main>
  );
};
