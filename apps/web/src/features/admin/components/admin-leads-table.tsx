'use client';

import type { ContactSubmissionRecord } from '@acme/contracts';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, Button, SectionHeader, StatusBeacon } from '@/components/ui';

interface AdminLeadsTableProps {
  readonly leads: readonly ContactSubmissionRecord[];
}

export const AdminLeadsTable = ({ leads }: AdminLeadsTableProps) => {
  const t = useTranslations('admin.leads');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedLead, setSelectedLead] = React.useState<ContactSubmissionRecord | null>(null);

  const filteredLeads = React.useMemo(() => {
    if (!searchQuery.trim()) return leads;
    const q = searchQuery.toLowerCase();
    return leads.filter(
      (l) =>
        l.identifier.toLowerCase().includes(q) ||
        l.returnAddress.toLowerCase().includes(q) ||
        l.encryptedPayload.toLowerCase().includes(q),
    );
  }, [leads, searchQuery]);

  return (
    <section aria-label="Lead Handshake CRM Table" className="relative flex w-full flex-col gap-6">
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-primary-signal font-mono text-xs tracking-wider"
        />

        <div className="flex items-center">
          <input
            type="text"
            value={searchQuery}
            placeholder={t('searchPlaceholder')}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-11 w-full max-w-md rounded-xl border bg-black px-4 font-mono text-xs placeholder:text-text-dim focus:border-primary-signal focus:outline-none focus:ring-1 focus:ring-primary-signal"
          />
        </div>

        {filteredLeads.length === 0 ? (
          <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-black p-12 text-center font-mono text-xs text-text-dim">
            <span>{t('noLeads')}</span>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-white/10 bg-white/2 text-[10px] text-text-dim uppercase">
                <tr>
                  <th className="px-4 py-3 sm:px-6">{t('colCallsign')}</th>
                  <th className="px-4 py-3 sm:px-6">{t('colEmail')}</th>
                  <th className="px-4 py-3 sm:px-6">{t('colDate')}</th>
                  <th className="px-4 py-3 sm:px-6">{t('colStatus')}</th>
                  <th className="px-4 py-3 text-right sm:px-6">{t('colAction')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="transition-colors hover:bg-white/2">
                    <td className="px-4 py-3 font-bold text-white sm:px-6">{lead.identifier}</td>
                    <td className="px-4 py-3 text-text-muted sm:px-6">{lead.returnAddress}</td>
                    <td className="px-4 py-3 text-text-dim sm:px-6 whitespace-nowrap">
                      {new Date(lead.createdAt).toISOString().split('T')[0]}
                    </td>
                    <td className="px-4 py-3 sm:px-6">
                      <span className="inline-flex items-center gap-1.5 text-status-success font-semibold text-[10px]">
                        <StatusBeacon variant="success" size="sm" pulse />
                        VERIFIED
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right sm:px-6">
                      <button
                        type="button"
                        onClick={() => setSelectedLead(lead)}
                        className="rounded border border-primary-signal/40 bg-primary-signal/10 px-2.5 py-1 text-[10px] font-bold text-primary-signal transition-all hover:bg-primary-signal/20 active:scale-95"
                      >
                        [ INSPECT ]
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedLead && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <StaggerItem variant="rise" className="w-full max-w-xl">
              <AnimatedBorder
                duration={5}
                color="#2E5BFF"
                className="w-full"
                contentClassName="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-bold text-white uppercase">{t('modalTitle')}</span>
                  <span className="text-[10px] text-text-dim">
                    [ ID: {selectedLead.id.slice(0, 8)} ]
                  </span>
                </div>

                <div className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/2 p-4 text-text-muted">
                  <span className="text-white font-bold">{selectedLead.identifier}</span>
                  <span className="text-primary-signal">{selectedLead.returnAddress}</span>
                  <span className="text-[10px] text-text-dim">
                    IP_HASH: {selectedLead.ipAddressHash}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-text-dim uppercase text-[10px]">PAYLOAD_CONTENT:</span>
                  <div className="max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-black/90 p-4 font-sans text-sm text-zinc-200 whitespace-pre-wrap leading-relaxed">
                    {selectedLead.encryptedPayload}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button variant="secondary" size="sm" onClick={() => setSelectedLead(null)}>
                    {t('close')}
                  </Button>
                </div>
              </AnimatedBorder>
            </StaggerItem>
          </div>
        )}
      </Stagger>
    </section>
  );
};
