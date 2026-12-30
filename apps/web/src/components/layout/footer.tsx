'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { BreakableHeading } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { Link, usePathname } from '@/i18n/navigation';

const sectionTitle =
  'text-xs font-semibold uppercase tracking-wider text-primary-signal md:text-sm';

interface FooterNode {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly isLast?: boolean;
}

const getFooterHref = (href: string, pathname: string): string => {
  if (href.startsWith('#') && pathname !== '/') {
    return `/${href}`;
  }
  return href;
};

export const Footer = () => {
  const t = useTranslations('footer');
  const pathname = usePathname();
  const nodes = t.raw('nodes') as readonly FooterNode[];

  return (
    <footer className="w-full max-w-full overflow-x-hidden border-t border-border-default bg-black font-mono text-text-high">
      <Stagger
        trigger="view"
        className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 md:gap-14 md:px-8 md:pt-14 lg:px-12 lg:pt-16"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:grid-cols-3 lg:gap-16">
          <StaggerItem className="flex min-w-0 flex-col gap-4">
            <h3 className={sectionTitle}>{t('rootDirectoryTitle')}</h3>

            <nav aria-label="Footer Directory" className="flex flex-col">
              {nodes.map((node) => (
                <Link
                  key={node.id}
                  href={getFooterHref(node.href, pathname)}
                  className="group relative flex min-h-11 w-full items-center pl-8 text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-text-high focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-signal md:min-h-9 md:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-8 text-border-default transition-colors group-hover:text-primary-signal"
                  >
                    <span
                      className={`absolute top-0 left-2 w-px bg-current ${
                        node.isLast ? 'h-1/2' : 'h-full'
                      }`}
                    />
                    <span className="absolute top-1/2 left-2 h-px w-5 bg-current" />
                  </span>
                  <span className="truncate">{node.label}</span>
                </Link>
              ))}
            </nav>
          </StaggerItem>

          <StaggerItem className="flex min-w-0 flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h3 className={sectionTitle}>{t('serverRoutingTitle')}</h3>

              <dl className="flex flex-col gap-2.5 text-xs tracking-wide md:text-sm">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 text-text-muted">{t('edgeRoutingLabel')}</dt>
                  <dd className="min-w-0 wrap-break-word text-text-high">
                    <BreakableHeading text={siteConfig.systemMetadata.routing} />
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 text-text-muted">{t('dnsLabel')}</dt>
                  <dd className="min-w-0 text-text-high">{t('dnsResolution')}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 text-text-muted">{t('transportLabel')}</dt>
                  <dd className="min-w-0 text-text-high">{t('transportValue')}</dd>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 text-text-muted">{t('gatewayLabel')}</dt>
                  <dd className="font-semibold text-status-success">[ {t('gatewayStatus')} ]</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2 border-t border-border-subtle pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-primary-signal">
                {t('corePowerStateTitle')}
              </h4>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="size-2 shrink-0 rounded-full bg-status-success shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span className="font-medium text-text-high">{t('systemStatusLabel')}</span>
                <span className="font-bold text-status-success">[ {t('operationalLabel')} ]</span>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="flex min-w-0 flex-col gap-4 md:col-span-2 lg:col-span-1">
            <h3 className={sectionTitle}>{t('systemEndpointsTitle')}</h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {siteConfig.systemEndpoints.map((endpoint) => (
                <a
                  key={endpoint.id}
                  href={endpoint.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-3 rounded-lg border border-border-subtle bg-black px-4 py-3 text-xs transition-colors hover:border-primary-signal hover:text-text-high focus-visible:text-text-high focus-visible:outline-none"
                  aria-label={`${endpoint.name} link`}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate font-medium tracking-wide text-text-high">
                      {endpoint.id} {'//'} {endpoint.name}
                    </span>
                    <span className="break-all text-xs tracking-wide text-text-muted">
                      [{endpoint.urlDisplay}]
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base text-primary-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </StaggerItem>
        </div>

        <StaggerItem
          variant="fade"
          className="flex flex-col items-start justify-between gap-4 border-t border-border-default pt-6 md:flex-row md:items-center"
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="relative flex size-2.5 shrink-0 items-center justify-center">
                <span className="relative inline-flex size-1.5 rounded-full bg-status-success" />
              </div>
              <span className="whitespace-nowrap text-xs uppercase tracking-wider text-text-dim">
                {t('deploymentLiveLabel')}
              </span>
            </div>

            <Link
              href="/privacy"
              className="text-xs uppercase tracking-wider text-text-muted underline-offset-4 hover:text-primary-signal hover:underline"
            >
              [ {t('privacyLinkLabel')} ]
            </Link>
          </div>

          <p className="min-w-0 font-sans text-xs uppercase leading-relaxed tracking-wider text-text-dim md:text-right">
            © 2026 {siteConfig.name.toUpperCase()} {'//'} {siteConfig.timezoneLabel} {'//'}{' '}
            {t('allEnginesSecured')}
          </p>
        </StaggerItem>
      </Stagger>
    </footer>
  );
};
