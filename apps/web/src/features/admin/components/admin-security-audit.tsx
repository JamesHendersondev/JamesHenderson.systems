'use client';

import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/providers/motion-primitives';
import { AnimatedBorder, SectionHeader, StatusBeacon } from '@/components/ui';

export const AdminSecurityAudit = () => {
  const t = useTranslations('admin.security');

  const auditLogs = [
    {
      id: '1',
      time: '14:22:04',
      event: 'PASETO_V4_TOKEN_VERIFIED',
      kid: '0xED25519_KEY_01',
      status: 'SUCCESS',
    },
    {
      id: '2',
      time: '13:58:12',
      event: 'RATE_LIMIT_SLIDING_WINDOW_CHECK',
      ip: 'HASH:8f3d1b9a',
      status: 'PASS',
    },
    {
      id: '3',
      time: '12:40:50',
      event: 'KMS_SECRET_ROTATION_AUDIT',
      target: 'AXIOM_SALT_2026',
      status: 'SYNCED',
    },
  ];

  return (
    <section aria-label="Security Audit Log" className="flex w-full flex-col gap-6">
      <Stagger trigger="mount" className="flex flex-col gap-6">
        <SectionHeader
          align="left"
          title={t('title')}
          subtitle={t('subtitle')}
          subtitleClassName="text-status-success font-mono text-xs tracking-wider"
        />

        <StaggerItem variant="rise">
          <AnimatedBorder
            duration={5}
            color="#10B981"
            className="w-full"
            contentClassName="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black p-6 font-mono text-xs shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-bold text-white uppercase">{t('auditTitle')}</span>
              <span className="flex items-center gap-1.5 text-status-success font-semibold text-[10px]">
                <StatusBeacon variant="success" size="sm" pulse />
                PROTOCOL: ED25519_ACTIVE
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/2 p-3 text-[11px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-text-dim">[{log.time}]</span>
                    <span className="font-bold text-white">{log.event}</span>
                  </div>
                  <span className="rounded bg-status-success/15 px-2 py-0.5 text-[10px] font-bold text-status-success">
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedBorder>
        </StaggerItem>
      </Stagger>
    </section>
  );
};
