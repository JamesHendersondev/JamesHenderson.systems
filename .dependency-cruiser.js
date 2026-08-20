/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    /* RULE 1: Strict Layering (The "Gravity" Rule) */
    {
      name: 'no-upstream-imports',
      comment: 'Shared packages cannot import from apps. Logic must flow strictly downwards.',
      severity: 'error',
      from: { path: '^packages/' },
      to: { path: '^apps/' },
    },
    /* RULE 2: UI Package Purity */
    {
      name: 'no-db-in-ui',
      comment: 'The UI package must never import database logic or ORM schemas.',
      severity: 'error',
      from: { path: '^packages/ui' },
      to: { path: '^packages/db' },
    },
    /* RULE 3: Contracts Purity */
    {
      name: 'no-db-in-contracts',
      comment: 'Contracts (Zod schemas) must remain pure and framework-agnostic.',
      severity: 'error',
      from: { path: '^packages/contracts' },
      to: { path: '^packages/db' },
    },
    /* RULE 4: No Circular Dependencies */
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: './tsconfig.base.json',
    },
    reporterOptions: {
      dot: {
        collapsePattern: 'packages/[^/]+',
      },
    },
  },
};
