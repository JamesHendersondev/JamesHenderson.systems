import type { SystemLog } from '@acme/contracts';

const EN_LOGS: readonly SystemLog[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174001',
    hexId: '0x4A2B',
    title: 'LAB_NOTE_OUTBOX_CACHE_INVALIDATION_RACE',
    slug: 'outbox-race-condition',
    summary:
      'Controlled concurrency stress test investigating race conditions where Redis pub/sub cache invalidation fires prior to PostgreSQL commit finalization.',
    contentMdx: `### EXPERIMENT_CONTEXT
Scope: Controlled architectural stress simulation during Sonderix outbox design.

When publishing cache invalidation events directly inside a database transaction callback before the transaction commits, concurrent readers observe stale cached state or re-populate stale rows before the write settles.

\`\`\`typescript
// Anti-pattern tested: publishing before commit settles
await db.transaction(async (tx) => {
  await tx.insert(subscriptions).values(payload);
  // Fires before commit completes: race window for concurrent readers
  await redis.publish('cache:invalidate', payload.userId);
});
\`\`\`

### ARCHITECTURAL_RESOLUTION
Adopted the Transactional Outbox pattern so the event record commits atomically alongside the business entity. A separate relay worker polls pending rows with row-level locks (\`SELECT ... FOR UPDATE SKIP LOCKED\`) and relies on idempotent consumers for at-least-once delivery.

\`\`\`sql
-- Atomic Outbox Intent Commit
BEGIN;
INSERT INTO subscriptions (id, user_id, status) VALUES ($1, $2, 'ACTIVE');
INSERT INTO outbox_events (id, event_name, payload) VALUES (gen_random_uuid(), 'SUB_CREATED', $3);
COMMIT;
\`\`\`

### KEY_TAKEAWAY
An outbox atomically persists intent—it does not magically make downstream Redis delivery synchronous. Worker idempotency and retry backoff remain mandatory.`,
    severityScore: '4/5',
    publishedAt: '2026-11-20T10:00:00.000Z',
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174002',
    hexId: '0x8F1C',
    title: 'EDGE_VALIDATION_PASETO_CLOCK_SKEW_TOLERANCE',
    slug: 'paseto-clock-skew',
    summary:
      'Distributed edge investigation evaluating false token rejections caused by minor clock drift across globally distributed isolates.',
    contentMdx: `### EXPERIMENT_CONTEXT
Scope: Failure-mode analysis for distributed Edge V8 isolates verifying stateless PASETO v4.public tokens.

With zero clock tolerance configured, minor clock variance between issuing nodes and distributed edge PoPs rejects valid freshly issued tokens.

\`\`\`typescript
// PASETO v4 verify boundary with 60-second clock skew tolerance
const payload = await V4.verify(token, publicKey, {
  issuer: 'https://auth.jameshenderson.dev',
  audience: 'https://api.jameshenderson.dev',
  clockTolerance: '1m',
});
\`\`\`

### ARCHITECTURAL_POLICY
Enforce a bounded 60-second clock skew window on stateless token verification while keeping total token lifetimes short.`,
    severityScore: '4/5',
    publishedAt: '2026-11-24T14:30:00.000Z',
    createdAt: '2026-11-24T14:30:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174003',
    hexId: '0x9E2D',
    title: 'V8_ISOLATE_STREAM_BUFFERING_HEAP_PRESSURE',
    slug: 'v8-isolate-memory-leak',
    summary:
      'Analysis of V8 isolate 128MB heap exhaustion caused by retaining large payload buffers synchronously instead of applying streaming backpressure.',
    contentMdx: `### EXPERIMENT_CONTEXT
Scope: Profiling V8 isolate memory limits (128MB cap) under concurrent large export payloads.

Synchronous string/buffer accumulation inside request handlers retains object references in heap memory until full assembly, creating acute heap pressure toward the 128MB ceiling rather than allowing incremental reclamation.

### ARCHITECTURAL_RESOLUTION
Use Web Standards \`TransformStream\` pipelines so chunks flow downstream as the client consumes them, enforcing natural backpressure and keeping peak memory footprint bounded.

\`\`\`typescript
// Bounded-Memory Streaming Pattern
const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  },
});
return new Response(sourceStream.pipeThrough(transformStream));
\`\`\`

### KEY_TAKEAWAY
In 128MB isolates, buffering entire exports in memory risks OOM termination; streaming transforms keep working set memory flat.`,
    severityScore: '4/5',
    publishedAt: '2026-11-28T09:15:00.000Z',
    createdAt: '2026-11-28T09:15:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174004',
    hexId: '0x1B4A',
    title: 'ARGON2ID_MEMORY_VS_LATENCY_PARAMETER_STUDY',
    slug: 'argon2id-wasm-benchmarks',
    summary:
      'Architectural study examining memory-hard Argon2id parameters inside 128MB edge isolates and why memory tuning matters under concurrent logins.',
    contentMdx: `### DESIGN_ANALYSIS
Scope: Evaluating Argon2id execution characteristics inside memory-constrained V8 isolates (128MB heap limit).

Password hashing is intentionally slow and memory-hard to resist GPU cracking. However, allocating 64MiB per hash inside a 128MB Worker isolate creates immediate concurrency bottlenecks: even two simultaneous logins exhaust available isolate RAM.

### ARCHITECTURAL_TRADE_OFFS
- **Option A (In-Isolate WASM):** Requires tight memory parameters (e.g., 19MiB OWASP baseline) and strict concurrency limits to avoid OOM crashes.
- **Option B (Dedicated Auth Node):** Offload memory-hard password verification to an isolated container or worker queue with dedicated RAM rather than running 64MiB hashes inside edge Workers.

### KEY_TAKEAWAY
Blindly applying standard server Argon2id defaults inside 128MB isolates causes concurrency OOM failures; either constrain memory parameters to OWASP minimums or offload hashing off the edge isolate.`,
    severityScore: '3/5',
    publishedAt: '2026-12-01T16:45:00.000Z',
    createdAt: '2026-12-01T16:45:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174005',
    hexId: '0x3C8F',
    title: 'DPOP_SINGLE_USE_NONCE_ATOMIC_SET_NX',
    slug: 'dpop-replay-bloom-filter',
    summary:
      'Evaluating distributed replay-attack mitigation for RFC 9449 DPoP proofs using atomic Redis SET NX EX vs. probabilistic Bloom filters.',
    contentMdx: `### PROBLEM_STATEMENT
RFC 9449 Demonstrating Proof-of-Possession (DPoP) requires tracking unique \`jti\` nonces to block replay attacks within a token validity window.

### WHY_BLOOM_FILTERS_FAIL_HERE
1. **False Positives:** Bloom filters probabilistically reject legitimate first-time requests.
2. **No Per-Key TTL:** Standard Bloom filters cannot expire individual nonces as tokens expire, eventually saturating.
3. **Managed Compatibility:** Serverless REST Redis providers (such as Upstash) do not include C-compiled \`RedisBloom\` (\`BF.*\`) modules.

### ARCHITECTURAL_RESOLUTION
Use native atomic \`SET key 1 EX ttl NX\` commands, which are O(1), support exact per-nonce TTL expiration, require zero external Redis modules, and guarantee zero false-positive rejections.

\`\`\`typescript
// Native Atomic Single-Use Nonce Lock (Upstash / Standard Redis compatible)
const result = await redis.set(\`dpop:jti:\${jti}\`, '1', {
  ex: 300, // 5-minute replay window TTL
  nx: true, // Atomic set-only-if-not-exists
});

if (result !== 'OK') {
  throw new UnauthorizedError('DPoP Nonce Replayed');
}
\`\`\``,
    severityScore: '4/5',
    publishedAt: '2026-12-04T11:20:00.000Z',
    createdAt: '2026-12-04T11:20:00.000Z',
  },
];

const DE_LOGS: readonly SystemLog[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174001',
    hexId: '0x4A2B',
    title: 'LABORNOTIZ_OUTBOX_CACHE_INVALIDIERUNGS_RACE',
    slug: 'outbox-race-condition',
    summary:
      'Kontrollierte Nebenläufigkeits-Simulation zur Untersuchung von Race-Conditions, bei denen Cache-Invalidierung vor dem PostgreSQL-Commit erfolgt.',
    contentMdx: `### VERSUCHSKONTEXT
Umfang: Kontrollierte Architektur-Simulation während des Entwurfs von Sonderix.

Wird eine Cache-Invalidierung innerhalb einer Datenbanktransaktion vor dem Commit gesendet, lesen parallele Anfragen veraltete Zustände aus dem Cache oder schreiben veraltete Werte zurück.

\`\`\`typescript
// Getestetes Anti-Pattern: Versand vor dem Commit
await db.transaction(async (tx) => {
  await tx.insert(subscriptions).values(payload);
  // Löst vor Abschluss des Commits aus
  await redis.publish('cache:invalidate', payload.userId);
});
\`\`\`

### ARCHITEKTUR_LÖSUNG
Einsatz des Transactional-Outbox-Musters: Der Datensatz und die Ereignisabsicht werden atomar in derselben Datenbanktransaktion gespeichert. Ein separater Relay-Worker verarbeitet Einträge mit \`SELECT ... FOR UPDATE SKIP LOCKED\` bei idempotenten Konsumenten.

\`\`\`sql
-- Atomares Outbox-Muster
BEGIN;
INSERT INTO subscriptions (id, user_id, status) VALUES ($1, $2, 'ACTIVE');
INSERT INTO outbox_events (id, event_name, payload) VALUES (gen_random_uuid(), 'SUB_CREATED', $3);
COMMIT;
\`\`\`

### ERKENNTNIS
Eine Outbox sichert die atomare Persistenz der Ereignisabsicht – sie garantiert allein keine synchrone Zustellung an nachgelagerte Systeme. Idempotente Konsumenten bleiben Pflicht.`,
    severityScore: '4/5',
    publishedAt: '2026-11-20T10:00:00.000Z',
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174002',
    hexId: '0x8F1C',
    title: 'EDGE_VALIDIERUNG_PASETO_UHRENDRIFT_TOLERANZ',
    slug: 'paseto-clock-skew',
    summary:
      'Analyse verteilter Edge-Knoten bezüglich ungerechtfertigter Token-Ablehnungen durch geringfügige Zeitabweichungen zwischen Isolaten.',
    contentMdx: `### VERSUCHSKONTEXT
Umfang: Fehleranalyse für verteilte Edge-V8-Isolate bei der Prüfung zustandsloser PASETO-v4-Tokens.

Bei strikter 0-Sekunden-Toleranz führen minimale Zeitabweichungen zwischen Aussteller und Edge-Knoten zu unnötigen Token-Abweisungen.

\`\`\`typescript
// PASETO v4 Verifizierung mit 60 Sekunden Toleranzfenster
const payload = await V4.verify(token, publicKey, {
  issuer: 'https://auth.jameshenderson.dev',
  audience: 'https://api.jameshenderson.dev',
  clockTolerance: '1m',
});
\`\`\`

### ARCHITEKTUR_REGEL
Ein begrenztes Zeitfenster von 60 Sekunden gleicht globale Zeitabweichungen aus, während die Gesamtlebensdauer des Tokens kurz bleibt.`,
    severityScore: '4/5',
    publishedAt: '2026-11-24T14:30:00.000Z',
    createdAt: '2026-11-24T14:30:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174003',
    hexId: '0x9E2D',
    title: 'V8_ISOLAT_STREAM_PUFFERUNG_HEAP_DRUCK',
    slug: 'v8-isolate-memory-leak',
    summary:
      'Analyse der 128-MB-Heap-Auslastung von V8-Isolaten durch synchrone Puffer-Konkatenation statt Streaming-Backpressure.',
    contentMdx: `### VERSUCHSKONTEXT
Umfang: Analyse der 128-MB-Speichergrenze von V8-Isolaten bei großen Datenexporten.

Durch synchrone String- und Puffer-Ansammlung innerhalb eines Handlers bleiben Referenzen bis zum vollständigen Export im Heap erhalten und treiben den Speicherverbrauch Richtung 128-MB-Limit.

### ARCHITEKTUR_LÖSUNG
Nutzung von Web-Standard-\`TransformStream\`-Pipelines zur schrittweisen Verarbeitung mit Backpressure, sodass der Spitzenbedarf im Arbeitsspeicher konstant niedrig bleibt.

\`\`\`typescript
// Streaming-Muster mit begrenztem Speicher
const transformStream = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(processChunk(chunk));
  },
});
return new Response(sourceStream.pipeThrough(transformStream));
\`\`\`

### ERKENNTNIS
In 128-MB-Isolaten führt vollständige Pufferung im RAM zu OOM-Abbrüchen; Streaming hält den Speicherverbrauch flach.`,
    severityScore: '4/5',
    publishedAt: '2026-11-28T09:15:00.000Z',
    createdAt: '2026-11-28T09:15:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174004',
    hexId: '0x1B4A',
    title: 'ARGON2ID_SPEICHER_VS_LATENZ_PARAMETERSTUDIE',
    slug: 'argon2id-wasm-benchmarks',
    summary:
      'Architekturstudie zum Speicherbedarf von Argon2id in 128-MB-Edge-Isolaten und den Auswirkungen auf parallele Anmeldungen.',
    contentMdx: `### ANALYSE
Umfang: Bewertung von speicherintensivem Passwort-Hashing innerhalb von 128-MB-Serverless-Isolaten.

Argon2id schützt durch hohen Speicherbedarf vor GPU-Angriffen. Eine Allokation von 64 MiB pro Hash innerhalb eines 128-MB-Isolats führt jedoch bei bereits zwei gleichzeitigen Logins zur Speichererschöpfung (OOM).

### ARCHITEKTUR_KOMPROMISSE
- **Option A (Im Isolat via WASM):** Erfordert streng begrenzte Speicherparameter (OWASP-Untergrenze) und Nebenläufigkeitsschutz.
- **Option B (Dedizierter Auth-Dienst):** Auslagerung speicherintensiver Passwortprüfungen auf Container oder dedizierte Nodes mit ausreichend RAM.

### ERKENNTNIS
Unreflektiertes Übernehmen klassischer Server-Defaults sprengt in 128-MB-Isolaten den RAM; Hashing sollte bei hoher Parallelität ausgelagert werden.`,
    severityScore: '3/5',
    publishedAt: '2026-12-01T16:45:00.000Z',
    createdAt: '2026-12-01T16:45:00.000Z',
  },
  {
    id: '123e4567-e89b-12d3-a456-426614174005',
    hexId: '0x3C8F',
    title: 'DPOP_EINMAL_NONCE_ATOMARES_SET_NX',
    slug: 'dpop-replay-bloom-filter',
    summary:
      'Vergleich verteilter Replay-Abwehr für RFC-9449-DPoP-Nachweise: Atomares Redis SET NX EX gegen probabilistische Bloom-Filter.',
    contentMdx: `### PROBLEMSTELLUNG
RFC 9449 (DPoP) erfordert die Nachverfolgung eindeutiger \`jti\`-Nonces zur Replay-Abwehr innerhalb eines Gültigkeitsfensters.

### WARUM_BLOOM_FILTER_UNPASSEND_SIND
1. **Falsch-Positiv-Rate:** Bloom-Filter lehnen legitime Erst-Anfragen probabilistisch ab.
2. **Kein Key-Ablauf:** Standard-Bloom-Filter unterstützen kein individuelles TTL-Ablaufdatum pro Nonce.
3. **Provider-Grenzen:** Serverless-REST-Anbieter wie Upstash stellen kein kompiliertes \`RedisBloom\`-Modul (\`BF.*\`) bereit.

### ARCHITEKTUR_LÖSUNG
Einsatz nativer atomarer \`SET key 1 EX ttl NX\`-Befehle in O(1) ohne Falsch-Positive und mit exakter Lebensdauer pro Nonce.

\`\`\`typescript
// Atomarer Einmal-Nonce-Schutz (kompatibel mit Upstash & Redis)
const result = await redis.set(\`dpop:jti:\${jti}\`, '1', {
  ex: 300,
  nx: true,
});

if (result !== 'OK') {
  throw new UnauthorizedError('DPoP Nonce bereits verwendet');
}
\`\`\``,
    severityScore: '4/5',
    publishedAt: '2026-12-04T11:20:00.000Z',
    createdAt: '2026-12-04T11:20:00.000Z',
  },
];

export const getSystemLogs = (locale: string): readonly SystemLog[] => {
  return locale === 'de' ? DE_LOGS : EN_LOGS;
};
