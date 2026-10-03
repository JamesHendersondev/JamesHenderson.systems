# James.systems

> Edge-native systems platform and live telemetry dashboard engineered for verified full-stack architecture, high-density telemetry streaming, and secure contact handshake transmission.

---

## 1. System Architecture

The platform operates as an edge-native monorepo orchestrated via **Turborepo** and **pnpm Catalogs**, decoupling static presentation from distributed edge computation and relational persistence.

```text
[ Client Browser ]
       │
       ▼
[ Cloudflare Global Edge Network (CDN / WAF / DNS) ]
       │
       ├──► Web Application (RSC / SSR) ──► [ Next.js App Router ]
       │
       └──► Edge API Router (/api/v1/*)  ──► [ Cloudflare Workers (Hono Router) ]
                                                   │
                                                   ├──► [ Neon Postgres (Drizzle ORM) ]
                                                   └──► [ Transactional Services ]
```

### Core Technologies

- **Frontend Application:** Next.js App Router, React 19, Tailwind CSS v4 Oxide engine, fluid clamp typography.
- **Edge API & Routing:** Hono v4 deployed to Cloudflare Workers isolates.
- **Persistence Layer:** Neon Serverless PostgreSQL with Drizzle ORM and transactional schema migrations.
- **Contracts & Validation:** Shared Zod schemas strictly implementing boundary validation across clients and servers.
- **Monorepo Engine:** Turborepo 2 with strict non-hoisted pnpm workspaces and centralized version catalogs.
- **Type Soundness:** TypeScript 7 with native CLI compilation, `noUncheckedIndexedAccess`, and strict null checks.

---

## 2. Monorepo Topology

```text
.
├── apps/
│   ├── web/        # Next.js App Router (RSC, Tailwind v4, Syne/Geist typography)
│   └── api/        # Edge API runtime (Cloudflare Workers / Hono router)
└── packages/
    ├── contracts/  # Shared boundary schemas & API contracts (Zod)
    ├── db/         # Drizzle ORM schemas, SQL migrations & Neon Postgres client
    ├── tsconfig/   # Centralized TypeScript compiler presets
    ├── ui/         # Design system primitives & tactical-brutalist components
    └── utils/      # Shared environment validation, logging & RFC 9457 errors
```

### Package Boundary Rules

- **UI Independence:** `packages/ui` contains pure design primitives and must never import database drivers or backend utilities.
- **Contract Purity:** `packages/contracts` contains framework-agnostic runtime validation schemas and DTO types.
- **Infrastructure Isolation:** Database connections and SQL entities live exclusively inside `packages/db`.

---

## 3. The 7-Layer Quality Gate

Every local commit and automated pipeline must pass a strict 6-layer automated verification cascade:

| Layer                  | Engine           | Responsibility                                 | Target Baseline |
| :--------------------- | :--------------- | :--------------------------------------------- | :-------------- |
| **1. Formatting**      | **Biome 2**      | Code style, import sorting, lint invariants    | < 50ms          |
| **2. AST & Cycles**    | **Oxlint**       | Import graph cycles, Rust-speed AST rules      | < 15ms          |
| **3. Monorepo Sanity** | **Sherif**       | Workspace catalog drift, version uniformity    | < 10ms          |
| **4. Package Exports** | **Publint**      | Validates `package.json` export contracts      | < 50ms          |
| **5. Dead Code**       | **Knip**         | Zombie files, unused exports & dependencies    | < 2.0s          |
| **6. Secret Shield**   | **Secretlint**   | Blocks leaked API keys, tokens, credentials    | < 25ms          |
| **7. Type Soundness**  | **TypeScript 7** | Full strict compilation (Zero `any` tolerance) | Full Turbo      |

---

## 4. Development Workflow

### Prerequisites

- Node.js >= 22.0.0
- pnpm >= 12.8.0

### Getting Started

```powershell
# 1. Install workspace dependencies
pnpm install

# 2. Run the complete 6-layer Quality Gate
pnpm verify

# 3. Auto-fix formatting and safe lint rules
pnpm fix

# 4. Start local development server (Turbopack)
pnpm dev
```

### Git Hook Hardening (`lefthook`)

Local commits are protected by a serialized `lefthook` pre-commit pipeline that formats staged files with Biome, evaluates Oxlint AST rules, enforces Sherif catalog consistency, scans for credentials via Secretlint, and validates full TypeScript compilation.
Commit messages are strictly validated against Conventional Commit specifications via `commitlint`.
