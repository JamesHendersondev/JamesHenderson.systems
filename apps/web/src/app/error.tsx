'use client';

import { Button } from '@acme/ui';
import Link from 'next/link';
import * as React from 'react';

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
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center font-mono">
      <div className="flex max-w-md flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 rounded-lg border border-status-error/40 bg-surface-elevated px-3 py-1 text-xs text-status-error">
          <span className="h-1.5 w-1.5 rounded-full bg-status-error animate-ping" />
          <span>[ STATUS: 500_KERNEL_PANIC ]</span>
        </div>

        <h1 className="font-syne text-4xl font-extrabold tracking-tight text-text-high md:text-5xl">
          SYSTEM_DEGRADED
        </h1>

        <div className="flex flex-col gap-2">
          <p className="text-xs md:text-sm text-text-muted leading-relaxed">
            An unhandled runtime fault interrupted execution. The error has been isolated.
          </p>
          {error.digest && (
            <code className="text-[11px] text-text-dim">TRACE_ID: {error.digest}</code>
          )}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button variant="danger" size="md" onClick={() => reset()}>
            [ RE_INITIALIZE ]
          </Button>
          <Button variant="secondary" size="md" asChild>
            <Link href="/">[ RETURN_TO_COMMAND ]</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ErrorBoundary;
