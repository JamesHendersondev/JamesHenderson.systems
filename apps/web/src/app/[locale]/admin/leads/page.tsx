'use client';

import type { ContactSubmissionRecord } from '@acme/contracts';
import * as React from 'react';
import { AdminHeader, AdminLeadsTable, AdminNavTabs } from '@/features/admin';

const AdminLeadsPage = () => {
  const [leads, setLeads] = React.useState<readonly ContactSubmissionRecord[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('/api/admin/leads')
      .then(async (res) => {
        const data = (await res.json()) as {
          leads?: ContactSubmissionRecord[];
          error?: string;
        };
        if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
        if (data.leads) setLeads(data.leads);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Failed to load leads');
      });
  }, []);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center overflow-x-clip bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-10">
        <AdminHeader />
        <AdminNavTabs />
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-status-error/40 bg-status-error/10 p-4 font-mono text-xs text-status-error"
          >
            [ LEADS_QUERY_ERROR ]: {error}
          </div>
        )}
        <AdminLeadsTable leads={leads} />
      </div>
    </main>
  );
};

export default AdminLeadsPage;
