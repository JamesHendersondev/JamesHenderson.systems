'use client';

import type { ContactSubmissionRecord } from '@acme/contracts';
import * as React from 'react';
import { AdminHeader, AdminLeadsTable, AdminNavTabs } from '@/features/admin';

const AdminLeadsPage = () => {
  const [leads, setLeads] = React.useState<readonly ContactSubmissionRecord[]>([]);

  React.useEffect(() => {
    fetch('/api/admin/leads')
      .then((res) => (res.ok ? res.json() : { leads: [] }))
      .then((data: { leads?: ContactSubmissionRecord[] }) => {
        if (data.leads) setLeads(data.leads);
      })
      .catch(() => setLeads([]));
  }, []);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center bg-black px-4 pt-24 pb-20 text-white sm:pt-28 md:pt-32 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10">
        <AdminHeader />
        <AdminNavTabs />
        <AdminLeadsTable leads={leads} />
      </div>
    </main>
  );
};

export default AdminLeadsPage;
