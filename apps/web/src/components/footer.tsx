'use client';

import Link from 'next/link';
import * as React from 'react';

interface DirectoryNode {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly isLast?: boolean;
}

const DIRECTORY_NODES: readonly DirectoryNode[] = [
  { id: '01', label: '01_COMMAND_CENTER', href: '#biometric-overview' },
  { id: '02', label: '02_THE_ARSENAL', href: '#arsenal-matrix' },
  { id: '03', label: '03_PROOF_OF_BUILD', href: '#proof-of-build' },
  { id: '04', label: '04_THE_ENGINEER', href: '#the-spark' },
  {
    id: '05',
    label: '05_DEPLOYMENT_INIT',
    href: '#deployment-initiation',
    isLast: true,
  },
] as const;

interface SystemEndpoint {
  readonly id: string;
  readonly name: string;
  readonly urlDisplay: string;
  readonly href: string;
}

const SYSTEM_ENDPOINTS: readonly SystemEndpoint[] = [
  {
    id: '01',
    name: 'GITHUB_NODE',
    urlDisplay: 'github.com/james',
    href: 'https://github.com',
  },
  {
    id: '02',
    name: 'LINKEDIN_NODE',
    urlDisplay: 'linkedin.com/in/james',
    href: 'https://linkedin.com',
  },
  {
    id: '03',
    name: 'REPO_SOURCE',
    urlDisplay: 'github.com/james/v1',
    href: 'https://github.com',
  },
] as const;

export const Footer = () => {
  return (
    <footer className="w-full border-t border-border-default bg-surface-base font-mono text-text-high">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16 flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:grid-cols-3 lg:gap-16">
          <div className="flex flex-col gap-5">
            <h3 className="text-xs md:text-sm font-semibold tracking-wider text-primary-signal uppercase">
              [ ROOT_DIRECTORY ]
            </h3>

            <nav aria-label="Footer Directory" className="flex flex-col">
              {DIRECTORY_NODES.map((node) => (
                <div key={node.id} className="group flex items-center gap-2.5 py-1">
                  <div className="relative flex h-5 w-5 shrink-0 items-center justify-center text-border-default group-hover:text-primary-signal transition-colors">
                    {node.isLast ? (
                      <svg
                        aria-hidden="true"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="stroke-current stroke-[1.5]"
                      >
                        <path d="M6 0v12h12" />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="stroke-current stroke-[1.5]"
                      >
                        <path d="M6 0v24M6 12h12" />
                      </svg>
                    )}
                  </div>

                  <Link
                    href={node.href}
                    className="text-xs md:text-sm uppercase tracking-wider text-text-muted transition-colors hover:text-text-high"
                  >
                    {node.label}
                  </Link>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};
