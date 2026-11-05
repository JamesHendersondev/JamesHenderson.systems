export const en = {
  hero: {
    headline: ['SYSTEMS THAT SCALE', 'INTERFACES THAT FEEL', 'INEVITABLE'] as const,
    description:
      'Engineering high-performance systems through high-velocity backends and high-fidelity interfaces. Building the technical substrate of the 2026 web. Focused on execution, performance, and bulletproof reliability.',
    telemetry: {
      initializing: 'INITIALIZING_SYSTEM_CORE',
      status: 'STATUS: STABLE',
      logs: [
        'INITIALIZING_SYSTEM_CORE...',
        'ARCHITECTURE: DISTRIBUTED_EDGE',
        'STATUS: HIGH_VELOCITY_EXECUTION',
        'MISSION: BUILDING_BULLETPROOF_BACKENDS',
      ] as const,
    },
  },
} as const;

export type ContentDictionary = typeof en;
