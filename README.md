# James.systems

> Edge-native systems platform and live telemetry dashboard engineered for verified full-stack architecture, high-density telemetry streaming, cryptographic PASETO v4 authorization, and secure contact handshake transmission.

---

## 1. System Architecture

The platform operates as an edge-native monorepo orchestrated via **Turborepo** and **pnpm Catalogs**, decoupling static presentation from distributed edge computation and relational persistence.

```text
[ Client Browser ]
       │
       ▼
[ Cloudflare Global Edge Network (Anycast CDN / WAF / DNS) ]
       │
       ├──► Web Application (RSC / SSR) ──► [ Next.js App Router (Cloudflare Pages) ]
       │
       └──► Edge API Router (/v1/*)      ──► [ Cloudflare Workers (Hono Router) ]
                                                   │
                                                   ├──► [ Neon Postgres (Drizzle ORM) ]
                                                   ├──► [ Upstash Redis (Rate Limiter) ]
                                                   └──► [ Telegram Bot Notification Dispatcher ]
```

### Core Technologies

- **Frontend Application:** Next.js App Router, React 19, Tailwind CSS v4 Oxide engine, fluid clamp typography, Lenis smooth scroll, Motion LazyMotion.
- **Edge API & Routing:** Hono v4 deployed to Cloudflare Workers V8 isolates with `nodejs_compat`.
- **Security & Authorization:** PASETO v4 (`v4.public`) Ed25519 asymmetric signature verification, Content Security Policy Level 3 with cryptographic per-request nonces.
- **Persistence Layer:** Neon Serverless PostgreSQL with Drizzle ORM and transactional schema migrations.
- **Rate Limiting:** Distributed sliding-window token bucket limiter over Upstash Redis REST pipeline with in-memory fallback.
- **Notifications:** Asynchronous Telegram Bot API alert dispatcher with markdown escaping.
- **Contracts & Validation:** Shared Zod schemas strictly implementing boundary validation across clients and servers with RFC 9457 Problem Details.
- **Monorepo Engine:** Turborepo 2 with strict non-hoisted pnpm workspaces and centralized version catalogs.
- **Type Soundness:** TypeScript 7 with native CLI compilation, `noUncheckedIndexedAccess`, and strict null checks.
- **Typography:** Clash Grotesk (display), Geist Sans (body prose), and JetBrains Mono (telemetry/code).

---

## 2. Monorepo Topology

```text
.
├── apps/
│   ├── web/        # Next.js App Router (RSC, Tailwind v4, Clash/Geist/Mono typography)
│   └── api/        # Edge API runtime (Cloudflare Workers / Hono router)
├── packages/
│   ├── contracts/  # Shared boundary schemas & API contracts (Zod + Vitest)
│   ├── db/         # Drizzle ORM schemas, SQL migrations & Neon Postgres client
│   ├── tsconfig/   # Centralized TypeScript compiler presets
│   └── utils/      # Shared environment validation, logging & RFC 9457 errors
└── e2e/            # Playwright end-to-end test suite and accessibility audits
```

### Package Boundary Rules

- **Contract Purity:** `packages/contracts` contains framework-agnostic runtime validation schemas, DTO types, and Vitest contract suites.
- **Infrastructure Isolation:** Database connections and SQL entities live exclusively inside `packages/db`.
- **Utility Decoupling:** Logging, environment parsing, and Problem Details serialization live in `packages/utils`.
- **UI Capsule:** Reusable design system primitives reside inside `apps/web/src/components/ui`.

---

## 3. Flagship Engineering Proofs

1. **Axiom Core (`/axiom`):** Edge-native identity and access management system implementing PASETO v4 Ed25519 cryptographic tokens, DPoP sender-constrained verification, and ClickHouse audit ingestion.
2. **Sonderix Core (`/sonderix`):** Enterprise modular monolith implementing hexagonal architecture, transactional outbox cache invalidation, and Stripe billing lifecycle orchestration.
3. **AI Commit Gen (`ai-commit-gen`):** Custom developer CLI utility analyzing semantic git diffs with local LLMs to generate Conventional Commits.
4. **James.systems (`/`):** Tactical-cyberpunk engineering substrate built on Next.js 16, Tailwind v4, Hono, and Neon Postgres, proving 100/100 Core Web Vitals and zero-CLS typography.

---

## 4. The 7-Layer Quality Gate

Every local commit and automated pipeline must pass a strict 7-layer automated verification cascade:

| Layer                        | Engine           | Responsibility                                 | Target Baseline |
| :--------------------------- | :--------------- | :--------------------------------------------- | :-------------- |
| **1. Type Soundness**        | **TypeScript 7** | Full strict compilation (Zero `any` tolerance) | Full Turbo      |
| **2. Unit & Contract Tests** | **Vitest**       | Contract boundary schemas & DTO test suites    | < 500ms         |
| **3. Formatting**            | **Biome 2**      | Code style, import sorting, lint invariants    | < 50ms          |
| **4. AST & Cycles**          | **Oxlint**       | Import graph cycles, Rust-speed AST rules      | < 15ms          |
| **5. Monorepo Sanity**       | **Sherif**       | Workspace catalog drift, version uniformity    | < 10ms          |
| **6. Dead Code**             | **Knip**         | Zombie files, unused exports & dependencies    | < 2.0s          |
| **7. Secret Shield**         | **Secretlint**   | Blocks leaked API keys, tokens, credentials    | < 25ms          |

---

## 5. Development Workflow

### Prerequisites

- Node.js >= 22.0.0
- pnpm >= 12.18.0

### Getting Started

```powershell
# 1. Install workspace dependencies
pnpm install

# 2. Run the complete 7-layer Quality Gate
pnpm verify

# 3. Auto-fix formatting and safe lint rules
pnpm fix

# 4. Start local development server (Turbopack)
pnpm dev
```

### Git Hook Hardening (`lefthook`)

Local commits are protected by a serialized `lefthook` pre-commit pipeline that formats staged files with Biome, evaluates Oxlint AST rules, enforces Sherif catalog consistency, scans for credentials via Secretlint, and validates full TypeScript compilation.
Commit messages are strictly validated against Conventional Commit specifications via `commitlint`.
