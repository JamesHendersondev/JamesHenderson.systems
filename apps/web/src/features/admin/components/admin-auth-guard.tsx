'use client';

import * as React from 'react';
import { AnimatedBorder, Button, StatusBeacon } from '@/components/ui';

interface AdminAuthGuardProps {
  readonly children: React.ReactNode;
}

export const AdminAuthGuard = ({ children }: AdminAuthGuardProps) => {
  const [passkey, setPasskey] = React.useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);
  const [authError, setAuthError] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isMounted, setIsMounted] = React.useState<boolean>(false);

  React.useEffect(() => {
    setIsMounted(true);
    const session = sessionStorage.getItem('operator_authenticated');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passkey.trim()) return;

    setIsLoading(true);
    setAuthError(false);

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey: passkey.trim() }),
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

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => undefined);
    sessionStorage.removeItem('operator_authenticated');
    setIsAuthenticated(false);
    setPasskey('');
  };

  if (!isMounted) return null;

  if (!isAuthenticated) {
    return (
      <main className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-black px-4 py-20 text-white">
        <AnimatedBorder
          duration={5}
          color="#EF4444"
          className="w-full max-w-md"
          contentClassName="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black p-6 sm:p-8 font-mono text-xs shadow-2xl"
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
      </main>
    );
  }

  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl justify-end px-4 pt-4 sm:px-8">
        <button
          type="button"
          onClick={handleLogout}
          className="rounded border border-white/10 bg-white/2 px-3 py-1 font-mono text-[10px] text-text-dim uppercase transition-colors hover:border-status-error hover:text-status-error"
        >
          [ DISCONNECT_SESSION ]
        </button>
      </div>
      {children}
    </>
  );
};
