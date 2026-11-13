'use client';

import Link from 'next/link';
import * as React from 'react';
import { Button } from '@/components/ui';

interface ErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

const ErrorBoundary = ({ error, reset }: ErrorProps) => {
  React.useEffect(() => {
    // biome-ignore lint/suspicious/noConsole: Client-side exception logging
    console.error('[RUNTIME_EXCEPTION_CAPTURED]:', error);
  }, [error]);

  return (
    <main className="flex min-h-[65vh] w-full flex-col items-center justify-center px-4 py-12 text-center font-mono sm:py-16">
      <div className="flex w-full max-w-sm flex-col items-center gap-5 sm:max-w-md sm:gap-6">
        <div className="inline-flex items-center gap-2 rounded-lg border border-status-error/40 bg-surface-elevated px-3 py-1 text-[11px] text-status-error sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-status-error animate-ping" />
          <span>[ STATUS: 500_KERNEL_PANIC ]</span>
        </div>

        <h1 className="w-full font-clash text-[clamp(1rem,4.8vw,2.75rem)] font-extrabold tracking-tight text-text-high text-balance leading-tight">
          SYSTEM_DEGRADED
        </h1>

        <div className="flex flex-col gap-2 px-2">
          <p className="text-xs text-text-muted leading-relaxed sm:text-sm">
            An unhandled runtime fault interrupted execution. The error has been isolated.
          </p>
          {error.digest && (
            <code className="text-[10px] text-text-dim sm:text-[11px]">
              TRACE_ID: {error.digest}
            </code>
          )}
        </div>

        <div className="flex w-full flex-col items-stretch justify-center gap-2.5 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
          <Button variant="danger" size="md" className="w-full sm:w-auto" onClick={() => reset()}>
            [ RE_INITIALIZE ]
          </Button>
          <Button variant="secondary" size="md" className="w-full sm:w-auto" asChild>
            <Link href="/">[ RETURN_TO_COMMAND ]</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ErrorBoundary;
