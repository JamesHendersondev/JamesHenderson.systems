import Link from 'next/link';
import { Stagger, StaggerItem } from '@/components/motion-primitives';
import { siteConfig } from '@/config/site';

interface DirectoryNode {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly isLast?: boolean;
}

export const Footer = () => {
  const footerNodes = siteConfig.footerNodes as readonly DirectoryNode[];

  return (
    <footer className="w-full border-t border-border-default bg-black font-mono text-text-high">
      <Stagger
        trigger="view"
        className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-12 md:gap-16 md:px-12 md:py-16"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:grid-cols-3 lg:gap-16">
          <StaggerItem className="flex flex-col items-center gap-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-signal md:text-sm">
              [ ROOT_DIRECTORY ]
            </h3>

            <nav aria-label="Footer Directory" className="flex flex-col">
              {footerNodes.map((node) => (
                <div key={node.id} className="group flex items-center gap-2.5 py-1">
                  <div className="relative flex h-5 w-5 shrink-0 items-center justify-center text-border-default transition-colors group-hover:text-primary-signal">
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
                    className="text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text-high md:text-sm"
                  >
                    {node.label}
                  </Link>
                </div>
              ))}
            </nav>
          </StaggerItem>

          <StaggerItem className="flex flex-col items-center justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-signal md:text-sm">
                [ SERVER_ROUTING_NODE ]
              </h3>

              <div className="flex flex-col gap-2.5 text-xs tracking-wide md:text-sm">
                <p className="text-text-high">IP_ADDR: {siteConfig.systemMetadata.ipAddress}</p>
                <p className="text-text-high">DNS_RESOLUTION: SECURE {'//'} EDGE_HONO</p>
                <p className="text-text-high">CERTIFICATE: SHA256_VERIFIED</p>
                <p className="flex items-center gap-2 text-text-high">
                  <span>GATEWAY_STATUS:</span>
                  <span className="font-semibold text-status-success">
                    [ {siteConfig.systemMetadata.gatewayStatus} ]
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-border-subtle pt-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-primary-signal">
                [ CORE_POWER_STATE ]
              </h4>
              <div className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-status-success shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span className="font-medium text-text-high">SYSTEM_INTEGRITY:</span>
                <span className="font-bold text-status-success">
                  [ {siteConfig.systemMetadata.systemIntegrity} ]
                </span>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-primary-signal md:text-sm">
              [ SYSTEM_ENDPOINTS ]
            </h3>

            <div className="flex flex-col gap-3">
              {siteConfig.systemEndpoints.map((endpoint) => (
                <a
                  key={endpoint.id}
                  href={endpoint.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-border-subtle bg-bg-elevated px-3.5 py-2.5 text-xs text-text-muted transition-colors hover:border-primary-signal hover:text-text-high"
                  aria-label={`${endpoint.name} link`}
                >
                  <span className="tracking-wide">
                    {endpoint.id} {'//'} {endpoint.name} ... [{endpoint.urlDisplay}]
                  </span>
                  <span className="text-primary-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </StaggerItem>
        </div>

        <StaggerItem
          variant="fade"
          className="flex flex-col items-center justify-between gap-4 border-t border-border-default pt-6 md:flex-row"
        >
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
            </div>
            <span className="text-[11px] uppercase tracking-wider text-text-dim">
              [ SYSTEM_CORE: OFFLINE_STANDBY ]
            </span>
          </div>

          <p className="text-center font-sans text-[11px] uppercase tracking-wider text-text-dim md:text-right">
            © 2026 {siteConfig.name.toUpperCase()} {'//'} EST_UTC_LHR. ALL ENGINES SECURED.
          </p>
        </StaggerItem>
      </Stagger>
    </footer>
  );
};
