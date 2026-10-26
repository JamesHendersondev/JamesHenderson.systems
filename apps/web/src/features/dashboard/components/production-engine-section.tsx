import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';

const HeaderTitle = () => (
  <div className="flex flex-col gap-1">
    <StaggerItem variant="slide">
      <h2 className="font-clash text-4xl font-bold uppercase leading-none text-text-high sm:text-6xl xl:text-7xl">
        THE PRODUCTION ENGINE
      </h2>
    </StaggerItem>
    <StaggerItem variant="fade">
      <span className="font-mono text-sm font-medium tracking-tight text-primary-signal uppercase">
        DESIGN-TO-EDGE
      </span>
    </StaggerItem>
  </div>
);

export const ProductionEngineSection = () => (
  <section
    id="production-engine"
    aria-label="Design to Edge Production Pipeline"
    className="relative flex w-full flex-col gap-10"
  >
    <Stagger trigger="view" className="flex flex-col gap-10">
      <HeaderTitle />
    </Stagger>
  </section>
);
