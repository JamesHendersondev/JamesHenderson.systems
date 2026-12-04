'use client';

import '@/styles/globals.css';
import Link from 'next/link';

const NotFound = () => {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-black px-4 py-16 text-center font-mono text-white antialiased selection:bg-primary-signal selection:text-white">
        <div className="relative flex w-full max-w-lg flex-col items-center gap-6 rounded-3xl border border-white/10 bg-black p-8 sm:p-12 shadow-[0_0_40px_rgba(0,0,0,0.9)]">
          <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/40 bg-black px-3 py-1 text-xs text-amber-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
            <span>[ STATUS: 404_NODE_NOT_FOUND ]</span>
          </div>

          <h1 className="font-clash text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
            NODE_UNREACHABLE
          </h1>

          <p className="max-w-sm font-sans text-xs leading-relaxed text-zinc-400 sm:text-sm">
            The requested system endpoint does not exist or has been decommissioned from the cluster
            routing table.
          </p>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-primary-signal/50 bg-black px-6 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-all duration-150 hover:border-primary-signal hover:bg-primary-signal/10 hover:shadow-[0_0_20px_rgba(46,91,255,0.25)] active:scale-95"
            >
              [ RETURN_TO_COMMAND ]
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
};

export default NotFound;
