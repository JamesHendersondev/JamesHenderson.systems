'use client';

import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, Button, StatusBeacon } from '@/components/ui';

export const AdminOverview = () => {
  const t = useTranslations('admin.overview');
  const [passkey, setPasskey] = React.useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);
  const [authError, setAuthError] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    const session = sessionStorage.getItem('operator_authenticated');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(false);

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey }),
      });

      if (response.ok) {
        sessionStorage.setItem('operator_authenticated', 'true');
        setIsAuthenticated(true);
      } else {
        setAuthError(true);
      }
    } catch {
      setAuthError(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <section
        aria-label="Operator Authentication Shield"
        className="flex w-full justify-center py-12"
      >
        <AnimatedBorder
          duration={5}
          color="#EF4444"
          className="w-full max-w-md"
          contentClassName="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-bold text-white uppercase">[ OPERATOR_VERIFICATION ]</span>
            <StatusBeacon variant="error" size="sm" pulse />
          </div>

          <p className="font-sans text-xs text-text-muted leading-relaxed">
            Restricted edge terminal. Enter the operator clearance key defined in your environment
            to access session telemetry and lead records.
          </p>

          <form onSubmit={handleAuth} className="flex flex-col gap-4">
            <input
              type="password"
              value={passkey}
              disabled={isLoading}
              placeholder=">_ ENTER_OPERATOR_PASSKEY..."
              onChange={(e) => setPasskey(e.target.value)}
              className="h-11 w-full rounded-xl border bg-black px-4 font-mono text-xs placeholder:text-text-dim focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal disabled:opacity-50"
            />

            {authError && (
              <span className="text-[10px] text-status-error font-bold">
                [ ERROR: INVALID_CLEARANCE_KEY ]
              </span>
            )}

            <Button variant="primary" size="md" className="w-full" isLoading={isLoading}>
              [ AUTHENTICATE_SESSION ]
            </Button>
          </form>
        </AnimatedBorder>
      </section>
    );
  }

  return (
    <section aria-label="System State Readout" className="flex w-full flex-col gap-6">
      <Stagger trigger="view" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#10B981"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.leadsLabel')}</span>
              <StatusBeacon variant="success" size="sm" pulse />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-white">01</span>
            <span className="text-[10px] text-status-success">{t('dbStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#2E5BFF"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.p95Label')}</span>
              <StatusBeacon variant="primary" size="sm" />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-primary-signal">
              18.4MS
            </span>
            <span className="text-[10px] text-primary-signal">{t('edgeStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#ffffff"
            className="w-full h-full"
            contentClassName="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-zinc-500 uppercase">{t('stats.uptimeLabel')}</span>
              <StatusBeacon variant="success" size="sm" />
            </div>
            <span className="font-clash text-4xl sm:text-5xl font-extrabold text-white">
              99.99%
            </span>
            <span className="text-[10px] text-status-success">{t('redisStatus')}</span>
          </AnimatedBorder>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
