'use client';

import * as React from 'react';

interface GlobalErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

const handleHardReload = () => {
  if (typeof window !== 'undefined') {
    window.location.reload();
  }
};

const GlobalError = ({ error, reset }: GlobalErrorProps) => {
  React.useEffect(() => {
    // biome-ignore lint/suspicious/noConsole: Root kernel panic error logging
    console.error('[ROOT_KERNEL_PANIC]:', {
      message: error.message,
      digest: error.digest,
      stack: error.stack,
    });
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-12 text-center font-mono text-white antialiased selection:bg-red-600 selection:text-white">
        <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-red-500/30 bg-black p-6 sm:p-8 shadow-[0_0_32px_rgba(239,68,68,0.15)]">
          <div className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 bg-black px-3 py-1 text-xs text-red-500">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
            <span>[ STATUS: ROOT_KERNEL_PANIC ]</span>
          </div>

          <h1 className="w-full text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
            FATAL_SYSTEM_CRASH
          </h1>

          <div className="flex flex-col gap-2.5 px-2">
            <p className="text-xs text-zinc-400 leading-relaxed sm:text-sm">
              A critical exception interrupted the root layout tree. Execution was halted to prevent
              state corruption.
            </p>
            {error.digest && (
              <code className="text-[11px] text-zinc-500">TRACE_ID: {error.digest}</code>
            )}
          </div>

          <div className="flex w-full flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-red-600 px-5 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-all hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-95 sm:w-auto"
            >
              [ RE_INITIALIZE ]
            </button>
            <button
              type="button"
              onClick={handleHardReload}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-zinc-800 bg-black px-5 font-mono text-xs font-semibold tracking-wider text-zinc-300 uppercase transition-all hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-600 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-95 sm:w-auto"
            >
              [ HARD_RESET ]
            </button>
          </div>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
