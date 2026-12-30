# James.systems

> Full-stack TypeScript software engineering platform built with Next.js 16, Tailwind CSS v4, Hono v4 on Cloudflare Workers, and Neon Serverless PostgreSQL.

---

## 1. System Architecture

The platform operates as a pnpm/Turborepo monorepo decoupling shared validation schemas, database persistence, edge API handlers, and the Next.js 16 application shell.

```text
[ Client Browser ]
       │
       ▼
[ Cloudflare Global Edge Network (TLS 1.3 / Anycast) ]
       │
       ├──► Web Application (Next.js 16 / OpenNext) ──► [ Cloudflare Workers (SSR/RSC & /api/admin/*) ]
       │
       └──► Edge API Router (/v1/*)                   ──► [ Cloudflare Workers (Hono v4 Router) ]
                                                               │
                                                               ├──► [ Neon Postgres (Drizzle ORM) ]
                                                               ├──► [ Upstash Redis (Rate Limiter) ]
                                                               └──► [ Telegram Bot Webhook Alerts ]
```

### Core Technologies

- **Frontend Application:** Next.js 16 App Router, React 19, Tailwind CSS v4 Oxide engine, Motion LazyMotion, route-scoped `next-intl` localization.
- **Backend API & Routing:** Hono v4 deployed to Cloudflare Workers V8 isolates (`nodejs_compat`).
- **Security & Authorization:** Fail-closed PASETO v4 (`v4.public`) Ed25519 verification middleware, HMAC-SHA256 signed `HttpOnly` admin sessions with 24-hour TTL expiration, CSP Level 3 cryptographic per-request nonces, `/24` IP subnet truncation + secret pepper hashing.
- **Persistence Layer:** Neon Serverless PostgreSQL with Drizzle ORM and SQL migrations.
- **Rate Limiting:** Sliding-window token rate limiting via Upstash Redis REST pipeline (with isolate fallback).
- **Contracts & Validation:** Shared Zod schemas enforcing boundary validation with RFC 9457 Problem Details error serialization.
- **Type Soundness:** TypeScript 7 strict compilation (`noUncheckedIndexedAccess`, zero `any`).

---

## 2. Monorepo Topology

```text
.
├── apps/
│   ├── web/        # Next.js 16 App Router (OpenNext Cloudflare Workers, Tailwind v4, Vitest)
│   └── api/        # Edge API runtime (Cloudflare Workers / Hono v4 router, Vitest)
├── packages/
│   ├── contracts/  # Shared Zod boundary schemas & DTOs (Vitest)
│   ├── db/         # Drizzle ORM schemas, SQL migrations & Neon Postgres client
│   ├── tsconfig/   # Centralized TypeScript compiler presets
│   └── utils/      # Shared environment validation, Pino logging & RFC 9457 errors
└── e2e/            # Playwright end-to-end test suite
```

---

## 3. Featured Engineering Proofs

1. **Axiom Auth (`/axiom`):** Cryptographic identity research testbed investigating 128MB V8 isolate limits, PASETO v4 Ed25519 verification, and RFC 9449 DPoP boundaries.
2. **Sonderix Backend (`/sonderix`):** Modular monolith backend exploring hexagonal domain separation, transactional outbox intent durability, Stripe webhooks, and singleflight cache coalescing.
3. **ai-commit (`ai-commit-generator`):** Local-first CLI utility analyzing git diffs via Ollama/Gemini with 6-pattern regex secret redaction and commit formatting.
4. **James.systems (`/substrate`):** Monorepo architecture powering this platform with strict boundary isolation and automated verification gates.

---

## 4. The 7-Layer Quality Gate

Every local commit (`lefthook`) and GitHub Actions run evaluates:

1. **TypeScript 7 (`tsc --noEmit`):** Full strict compilation across all workspaces.
2. **Vitest:** Unit and contract tests across `packages/contracts`, `apps/api`, and `apps/web`.
3. **Biome 2:** Code style formatting and JSX linting.
4. **Oxlint:** AST rules and circular dependency detection.
5. **Sherif:** Workspace package catalog consistency.
6. **Knip:** Dead export and unused file pruning.
7. **Secretlint:** Pre-commit credential scanning.

---

## 5. Development Workflow

```bash
# 1. Install workspace dependencies
pnpm install

# 2. Run the complete 7-layer verification pipeline
pnpm verify

# 3. Start local development servers (Next.js + Wrangler)
pnpm dev
```
