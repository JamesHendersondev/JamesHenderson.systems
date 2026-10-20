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
export const ArsenalSection = () => (
  <section
    id="arsenal-matrix"
    aria-label="Technical Arsenal and Systems Telemetry"
    className="relative flex w-full flex-col gap-8 h-200"
  >
    <ArsenalBackground />
  </section>
);
