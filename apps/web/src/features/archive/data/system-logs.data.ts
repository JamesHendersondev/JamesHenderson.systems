import type { SystemLog } from '@acme/contracts';

export const SYSTEM_LOGS_DATA: readonly SystemLog[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174001',
    hexId: '0x4A2B',
    title: 'POST_MORTEM_OUTBOX_TRANSACTION_RACE_CONDITION',
    slug: 'outbox-race-condition',
    summary:
      'Race condition identified during high-concurrency billing webhook events where cache invalidation preceded transactional database commit, resulting in dirty reads.',
    contentMdx: `### INCIDENT_SUMMARY
During high-volume stripe billing reconciliations (800+ req/sec), a race condition manifested between the relational transaction commit and the Redis pub/sub cache invalidation relay.

\`\`\`typescript
// Root Cause: Non-atomic dispatch
await db.transaction(async (tx) => {
  await tx.insert(subscriptions).values(payload);
  // Fired before commit finalized
  await redis.publish('cache:invalidate', payload.userId);
});
\`\`\`

### RESOLUTION_ARCHITECTURE
Enforced the Transactional Outbox pattern using ACID local commits. Events are written to the \`outbox_events\` table within the same transaction and polled using \`SELECT ... FOR UPDATE SKIP LOCKED\`.

\`\`\`sql
-- Atomic Outbox Pattern
BEGIN;
INSERT INTO subscriptions (id, user_id, status) VALUES ($1, $2, 'ACTIVE');
INSERT INTO outbox_events (id, event_name, payload) VALUES (gen_random_uuid(), 'SUB_CREATED', $3);
COMMIT;
\`\`\`

### MTTR_IMPACT
- Detection: 12 minutes
- Resolution: 45 minutes
- Data Drift: 0.00% across all customer accounts.`,
    severityScore: '5/5',
    publishedAt: '2026-04-12T10:00:00.000Z',
    createdAt: '2026-04-12T10:00:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174002',
    hexId: '0x8F1C',
    title: 'PASETO_V4_CLOCK_SKEW_EDGE_VALIDATION_FAILURE',
    slug: 'paseto-clock-skew',
    summary:
      'Edge isolates across secondary regions rejected valid authentication tokens due to minor clock skew variations exceeding the strict 0-second threshold.',
    contentMdx: `### INCIDENT_SUMMARY
Edge V8 worker isolates running on secondary Anycast nodes experienced token validation drops during international failover drills. The root cause was an unconfigured clock tolerance parameter.

\`\`\`typescript
// Fix applied to PASETO v4 verify handler
const payload = await V4.verify(token, publicKey, {
  issuer: 'https://auth.jamesarmstrong.dev',
  audience: 'https://api.jamesarmstrong.dev',
  clockTolerance: '1m', // 60s tolerance for international edge jitter
});
\`\`\`

### ARCHITECTURAL_HARDENING
- Enforced 60-second atomic clock tolerance across all edge ingress gateways.
- Added synthetic NTP drift telemetry probes to edge health checks.`,
    severityScore: '4/5',
    publishedAt: '2026-05-18T14:30:00.000Z',
    createdAt: '2026-05-18T14:30:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174003',
    hexId: '0x9E2D',
    title: 'V8_ISOLATE_HEAP_LIMIT_EXHAUSTION_DEFENSE',
    slug: 'v8-isolate-memory-leak',
    summary:
      'Cloudflare Worker memory cap of 128MB approached due to accumulated buffer references in unpiped stream transforms during heavy file audit streaming.',
    contentMdx: `### INCIDENT_SUMMARY
High-concurrency CSV export requests caused heap memory to spike towards the 128MB V8 isolate ceiling. Plain text memory allocations in chunk loops bypassed garbage collection cycles.

### ROOT_CAUSE_ANALYSIS
Buffers were being concatenated synchronously in memory rather than utilizing Web Standards \`TransformStream\` with backpressure management.

\`\`\`typescript
// Modern TransformStream Implementation
const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  }
});
return new Response(sourceStream.pipeThrough(transformStream));
\`\`\`

### TELEMETRY_OBSERVATION
Heap consumption dropped from 118MB to an average baseline of 18MB per isolate.`,
    severityScore: '4/5',
    publishedAt: '2026-06-02T09:15:00.000Z',
    createdAt: '2026-06-02T09:15:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174004',
    hexId: '0x1B4A',
    title: 'ARGON2ID_WASM_SIMD_EXECUTION_BENCHMARKS',
    slug: 'argon2id-wasm-benchmarks',
    summary:
      'Performance evaluation and tuning of WASM-compiled Argon2id password hashing inside resource-constrained serverless execution environments.',
    contentMdx: `### BENCHMARK_PROTOCOL
Evaluated cryptographic key derivation under memory-hard parameters:
- Memory: 64MiB
- Iterations: 3
- Parallelism: 1

\`\`\`text
[ BENCHMARK RESULTS // V8 EDGE WORKER ]
Execution Time (No SIMD):   84.2ms
Execution Time (WASM SIMD): 18.6ms
Speedup Factor:             4.52x
\`\`\`

### DEPLOYMENT_POLICY
Enabled 128-bit SIMD vectorization flags in the C++ to WASM compilation pipeline, meeting the sub-20ms edge latency SLO.`,
    severityScore: '3/5',
    publishedAt: '2026-07-14T16:45:00.000Z',
    createdAt: '2026-07-14T16:45:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174005',
    hexId: '0x3C8F',
    title: 'DPOP_REPLAY_NONCE_BLOOM_FILTER_HARDENING',
    slug: 'dpop-replay-bloom-filter',
    summary:
      'Distributed replay-attack mitigation using Redis Bloom filters for O(1) single-use cryptographic token authorization proof verification.',
    contentMdx: `### PROBLEM_STATEMENT
RFC 9449 Demonstrating Proof-of-Possession (DPoP) mandates that every client assertion contains a unique single-use \`jti\` claim. High throughput requires ultra-fast existence checks.

\`\`\`typescript
// Redis Bloom Filter Verification
const exists = await redis.bf.exists('dpop:nonces', jti);
if (exists) {
  throw new UnauthorizedError('DPoP Nonce Replayed');
}
await redis.bf.add('dpop:nonces', jti);
\`\`\`

### SECURITY_VERIFICATION
- False positive probability: 0.0001%
- Evaluation latency: 0.8ms via Upstash REST pipeline.`,
    severityScore: '4/5',
    publishedAt: '2026-08-01T11:20:00.000Z',
    createdAt: '2026-08-01T11:20:00.000Z',
  },
];
