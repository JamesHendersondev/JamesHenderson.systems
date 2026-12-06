import type { SystemLog } from '@acme/contracts';

const EN_LOGS: readonly SystemLog[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174001',
    hexId: '0x4A2B',
    title: 'POST_MORTEM_OUTBOX_TRANSACTION_RACE_CONDITION',
    slug: 'outbox-race-condition',
    summary:
      'Race condition identified during high-concurrency billing webhook events where cache invalidation preceded transactional database commit, resulting in stale cache reads.',
    contentMdx: `### INCIDENT_SUMMARY
During high-volume stripe billing reconciliations (800+ req/sec simulated benchmark), a race condition manifested between the relational transaction commit and the Redis pub/sub cache invalidation relay.

\`\`\`typescript
// Root Cause: Non-atomic dispatch
await db.transaction(async (tx) => {
  await tx.insert(subscriptions).values(payload);
  // Fired before commit finalized, leading to stale cache reads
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
- State Consistency: 100% verified across simulated accounts.`,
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
  issuer: 'https://auth.jameshenderson.dev',
  audience: 'https://api.jameshenderson.dev',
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
// Atomic Redis Execution (Eliminates Concurrency Race)
const wasAdded = await redis.eval(\`
  if redis.call('BF.EXISTS', KEYS[1], ARGV[1]) == 1 then
    return 0
  else
    return redis.call('BF.ADD', KEYS[1], ARGV[1])
  end
\`, ['dpop:nonces'], [jti]);

if (!wasAdded) {
  throw new UnauthorizedError('DPoP Nonce Replayed or Already Processed');
}
\`\`\`

### SECURITY_VERIFICATION
- False positive probability bound: 0.0001%
- Evaluation latency: ~0.8ms via Upstash REST pipeline.`,
    severityScore: '4/5',
    publishedAt: '2026-08-01T11:20:00.000Z',
    createdAt: '2026-08-01T11:20:00.000Z',
  },
];

const DE_LOGS: readonly SystemLog[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174001',
    hexId: '0x4A2B',
    title: 'POST_MORTEM_OUTBOX_TRANSAKTIONS_RACE_CONDITION',
    slug: 'outbox-race-condition',
    summary:
      'Race-Condition bei hochkonkurrenten Abrechnungs-Webhooks identifiziert, bei der die Cache-Invalidierung vor dem Datenbank-Commit stattfand und zu veralteten Cache-Zuständen führte.',
    contentMdx: `### ZWISCHENFALL_ZUSAMMENFASSUNG
Bei hochfrequenten Stripe-Abrechnungsabgleichen trat eine Race-Condition zwischen dem relationalen Datenbank-Commit und der Redis-Cache-Invalidierung auf.

\`\`\`typescript
// Ursache: Nicht-atomare Ausführung
await db.transaction(async (tx) => {
  await tx.insert(subscriptions).values(payload);
  // Wurde vor dem finalen Commit ausgelöst
  await redis.publish('cache:invalidate', payload.userId);
});
\`\`\`

### ARCHITEKTUR_LÖSUNG
Erzwingung des Transactional-Outbox-Musters mittels lokaler ACID-Commits. Ereignisse werden innerhalb derselben Transaktion in die Tabelle \`outbox_events\` geschrieben und mittels \`SELECT ... FOR UPDATE SKIP LOCKED\` verarbeitet.

\`\`\`sql
-- Atomares Outbox-Muster
BEGIN;
INSERT INTO subscriptions (id, user_id, status) VALUES ($1, $2, 'ACTIVE');
INSERT INTO outbox_events (id, event_name, payload) VALUES (gen_random_uuid(), 'SUB_CREATED', $3);
COMMIT;
\`\`\`

### MTTR_AUSWIRKUNG
- Erkennung: 12 Minuten
- Behebung: 45 Minuten
- Datenkonsistenz: 100% verifiziert.`,
    severityScore: '5/5',
    publishedAt: '2026-04-12T10:00:00.000Z',
    createdAt: '2026-04-12T10:00:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174002',
    hexId: '0x8F1C',
    title: 'PASETO_V4_CLOCK_SKEW_EDGE_VALIDIERUNGSFEHLER',
    slug: 'paseto-clock-skew',
    summary:
      'Edge-Isolate in sekundären Regionen wiesen gültige Authentifizierungs-Token aufgrund von Uhren-Skew-Schwankungen ab, die den strikten 0-Sekunden-Schwellenwert überschritten.',
    contentMdx: `### ZWISCHENFALL_ZUSAMMENFASSUNG
V8-Worker-Isolate auf sekundären Anycast-Knoten verloren bei internationalen Ausfalltests Token-Validierungen. Ursache war ein nicht konfigurierter Uhrentoleranz-Parameter.

\`\`\`typescript
// Behebung im PASETO v4 Verify-Handler
const payload = await V4.verify(token, publicKey, {
  issuer: 'https://auth.jameshenderson.dev',
  audience: 'https://api.jameshenderson.dev',
  clockTolerance: '1m', // 60s Toleranz gegen Edge-Netzwerk-Jitter
});
\`\`\`

### ARCHITEKTUR_HÄRTUNG
- Erzwingung einer 60-Sekunden-Atomuhrtoleranz auf allen Ingress-Gateways.
- Einrichtung synthetischer NTP-Drift-Telemetrieprüfungen in den Edge-Health-Checks.`,
    severityScore: '4/5',
    publishedAt: '2026-05-18T14:30:00.000Z',
    createdAt: '2026-05-18T14:30:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174003',
    hexId: '0x9E2D',
    title: 'V8_ISOLAT_SPEICHERLIMIT_ERSCHÖPFUNGSABWEHR',
    slug: 'v8-isolate-memory-leak',
    summary:
      'Cloudflare Worker Speicherlimit von 128MB wurde aufgrund akkumulierter Puffer-Referenzen in ungepufferten Stream-Transformationen während Dateiexporten fast erreicht.',
    contentMdx: `### ZWISCHENFALL_ZUSAMMENFASSUNG
Hochkonkurrente CSV-Exporte führten zu einem Speicheranstieg in Richtung der 128MB-Obergrenze des V8-Isolats.

\`\`\`typescript
// Moderne TransformStream-Implementierung
const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  }
});
return new Response(sourceStream.pipeThrough(transformStream));
\`\`\`

### TELEMETRIE_BEOBACHTUNG
Der Heap-Verbrauch sank von 118MB auf einen Durchschnittswert von 18MB pro Isolat.`,
    severityScore: '4/5',
    publishedAt: '2026-06-02T09:15:00.000Z',
    createdAt: '2026-06-02T09:15:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174004',
    hexId: '0x1B4A',
    title: 'ARGON2ID_WASM_SIMD_AUSFÜHRUNGS_BENCHMARKS',
    slug: 'argon2id-wasm-benchmarks',
    summary:
      'Leistungsbewertung und Tuning von WASM-kompiliertem Argon2id-Passwort-Hashing in ressourcenbeschränkten Serverless-Ausführungsumgebungen.',
    contentMdx: `### BENCHMARK_PROTOKOLL
Schlüsselableitung unter speicherintensiven Parametern (64MiB, 3 Iterationen, 1 Thread):

\`\`\`text
[ BENCHMARK-ERGEBNISSE // V8 EDGE WORKER ]
Ausführungszeit (Ohne SIMD): 84.2ms
Ausführungszeit (WASM SIMD): 18.6ms
Beschleunigungsfaktor:       4.52x
\`\`\`

Das sub-20ms Edge-Latenzziel wurde vollständig erreicht.`,
    severityScore: '3/5',
    publishedAt: '2026-07-14T16:45:00.000Z',
    createdAt: '2026-07-14T16:45:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174005',
    hexId: '0x3C8F',
    title: 'DPOP_REPLAY_NONCE_BLOOM_FILTER_HÄRTUNG',
    slug: 'dpop-replay-bloom-filter',
    summary:
      'Verteilte Replay-Angriffsabwehr mittels Redis-Bloom-Filtern zur atomaren Verifizierung von kryptografischen DPoP-Token.',
    contentMdx: `### PROBLEMSTELLUNG
RFC 9449 (DPoP) verlangt, dass jede Anfrage einen eindeutigen jti-Wert enthält. Hochdurchsatz erfordert eine atomare Existenzprüfung.

\`\`\`typescript
// Atomare Redis-Prüfung verhindert Race-Conditions
const wasAdded = await redis.eval(\`
  if redis.call('BF.EXISTS', KEYS[1], ARGV[1]) == 1 then
    return 0
  else
    return redis.call('BF.ADD', KEYS[1], ARGV[1])
  end
\`, ['dpop:nonces'], [jti]);

if (!wasAdded) {
  throw new UnauthorizedError('DPoP Nonce bereits verwendet');
}
\`\`\`

- Falsch-Positiv-Wahrscheinlichkeit: 0,0001 %
- Prüflatenz: ~0,8ms via Upstash REST-Pipeline.`,
    severityScore: '4/5',
    publishedAt: '2026-08-01T11:20:00.000Z',
    createdAt: '2026-08-01T11:20:00.000Z',
  },
];

export const getSystemLogs = (locale: string): readonly SystemLog[] => {
  return locale === 'de' ? DE_LOGS : EN_LOGS;
};
