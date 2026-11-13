'use client';

import Link from 'next/link';
import { Button } from '@/components/ui';

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center font-mono">
      <div className="flex max-w-md flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 rounded-lg border border-border-default bg-surface-elevated px-3 py-1 text-xs text-status-warning">
          <span className="h-1.5 w-1.5 rounded-full bg-status-warning animate-pulse" />
          <span>[ STATUS: 404_NODE_NOT_FOUND ]</span>
        </div>

        <h1 className="w-full font-clash text-[clamp(1rem,4.8vw,2.75rem)] font-extrabold tracking-tight text-text-high text-balance leading-tight">
          NODE_UNREACHABLE
        </h1>

        <p className="text-xs md:text-sm text-text-muted leading-relaxed">
          The requested system endpoint does not exist or has been decommissioned from the cluster
          routing table.
        </p>

        <div className="pt-2">
          <Button variant="secondary" size="md" asChild>
            <Link href="/">[ RETURN_TO_COMMAND ]</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
