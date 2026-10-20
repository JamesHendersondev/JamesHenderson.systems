import Image from 'next/image';

const ArsenalBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden z-0"
    >
      <div className="opacity-50">
        <Image
          src="/NoiseAndTexture.svg"
          alt=""
          fill
          priority
          sizes="(min-width: 1360px) 1360px, 100vw"
          className="object-cover object-center opacity-15"
        />
        <div className="flex flex-col w-full gap-8 justify-between opacity-15">
          {Array.from({ length: 16 }, () => crypto.randomUUID()).map((id) => (
            <div key={id} className="flex flex-row w-full justify-between">
              {Array.from({ length: 24 }, () => crypto.randomUUID()).map((id) => (
                <div key={id} className="h-1.5 w-1.5 rounded-full bg-[#D9D9D9]" />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.35)_25%,rgba(0,0,0,0.7)_50%,#000000_75%,#000000_100%)]" />
      </div>
    </div>
  );
};

const ArsenalHeader = () => (
  <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end z-10">
    <div className="flex flex-col gap-1">
      <h2 className="font-clash text-3xl font-extrabold tracking-wider text-text-high uppercase sm:text-5xl">
        <span className="relative inline-grid">
          <span className="col-start-1 row-start-1">ARSENAL</span>
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              col-start-1 row-start-1
              text-transparent
              opacity-[0.2]
              bg-[url('/NoiseAndTexture.svg')]
              bg-repeat
              bg-clip-text
              [-webkit-background-clip:text]
            "
          >
            ARSENAL
          </span>
        </span>
      </h2>

      <span className="font-mono text-xs font-semibold tracking-widest text-primary-signal uppercase">
        [STATUS: FULLY_OPERATIONAL]
      </span>
    </div>

    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-primary-signal sm:text-xs">
      <span>[ LOAD_BALANCER: ACTIVE ]</span>
      <span>[ NODE_COUNT: 12 ]</span>
      <span>[ UPTIME: 99.998% ]</span>
    </div>
  </div>
);

export const ArsenalSection = () => (
  <section
    id="arsenal-matrix"
    aria-label="Technical Arsenal and Systems Telemetry"
    className="relative flex w-full flex-col gap-8 h-200"
  >
    <ArsenalHeader />
    <ArsenalBackground />
  </section>
);
