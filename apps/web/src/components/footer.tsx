'use client';

import Link from 'next/link';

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

export function Footer() {
  return (
    <footer className="w-full border-t border-border-default bg-surface-base font-mono text-text-high">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16 flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:grid-cols-3 lg:gap-16">
          {/* -------------------------------------------------------------------
              COLUMN 1: Root Directory Tree
             ------------------------------------------------------------------- */}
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

          <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-xs md:text-sm font-semibold tracking-wider text-primary-signal uppercase">
                [ SERVER_ROUTING_NODE ]
              </h3>

              <div className="flex flex-col gap-2.5 text-xs md:text-sm tracking-wide">
                <p className="text-text-high">IP_ADDR: 127.0.0.1 (LOCALHOST)</p>
                <p className="text-text-high">DNS_RESOLUTION: SECURE {'//'} EDGE_HONO</p>
                <p className="text-text-high">CERTIFICATE: SHA256_VERIFIED</p>
                <p className="flex items-center gap-2 text-text-high">
                  <span>GATEWAY_STATUS:</span>
                  <span className="font-semibold text-terminal-green">[ ACTIVE ]</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-border-subtle pt-4">
              <h4 className="text-[11px] font-semibold tracking-wider text-primary-signal uppercase">
                [ CORE_POWER_STATE ]
              </h4>
              <div className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-terminal-green shadow-[0_0_8px_rgba(0,255,65,0.6)]" />
                <span className="text-text-high font-medium">SYSTEM_INTEGRITY:</span>
                <span className="font-bold text-terminal-green">[ NOMINAL_100% ]</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            <h3 className="text-xs md:text-sm font-semibold tracking-wider text-primary-signal uppercase">
              [ SYSTEM_ENDPOINTS ]
            </h3>

            <div className="flex flex-col gap-3">
              {SYSTEM_ENDPOINTS.map((endpoint) => (
                <a
                  key={endpoint.id}
                  href={endpoint.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-xs text-text-muted transition-all hover:border-primary-signal hover:text-text-high"
                  aria-label={`${endpoint.name} link`}
                >
                  <span className="tracking-wide">
                    {endpoint.id} {'//'} {endpoint.name} ... [{endpoint.urlDisplay}]
                  </span>
                  <span className="text-primary-signal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border-default pt-6 md:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
            </div>
            <span className="text-[11px] text-text-dim tracking-wider uppercase">
              [ SYSTEM_CORE: OFFLINE_STANDBY ]
            </span>
          </div>

          <p className="font-sans text-[11px] tracking-wider text-text-dim uppercase text-center md:text-right">
            © 2026 JAMES ARMSTRONG {'//'} EST_UTC_LHR. ALL ENGINES SECURED.
          </p>
        </div>
      </div>
    </footer>
  );
}
