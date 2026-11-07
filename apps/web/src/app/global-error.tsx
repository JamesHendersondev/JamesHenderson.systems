'use client';

import * as React from 'react';

interface GlobalErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  React.useEffect(() => {
    // biome-ignore lint/suspicious/noConsole: Root kernel panic error logging
    console.error('[ROOT_KERNEL_PANIC]:', error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-12 text-center font-mono text-white antialiased">
        <div className="flex w-full max-w-md flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-lg border border-red-500/40 bg-zinc-900 px-3 py-1 text-xs text-red-500">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
            <span>[ STATUS: ROOT_KERNEL_PANIC ]</span>
          </div>

          <h1 className="w-full text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            FATAL_SYSTEM_CRASH
          </h1>

          <div className="flex flex-col gap-2 px-2">
            <p className="text-xs text-zinc-400 leading-relaxed sm:text-sm">
              A fatal exception interrupted the root layout tree. Execution was halted to protect
              system state.
            </p>
            {error.digest && (
              <code className="text-[11px] text-zinc-500">TRACE_ID: {error.digest}</code>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-red-600 px-5 font-mono text-sm font-medium text-white transition-colors hover:bg-red-700 active:scale-95"
            >
              [ RE_INITIALIZE ]
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
