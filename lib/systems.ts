// Data for the interactive architecture canvas. Coordinates live in an
// 720 × 420 viewBox; (x, y) is each node's CENTER. Details are real mechanisms.

export type NodeType = "edge" | "compute" | "data" | "queue";

export type SysNode = {
  id: string;
  label: string;
  type: NodeType;
  x: number;
  y: number;
  detail: string;
};

export type SysEdge = { from: string; to: string };

export type System = {
  id: string;
  name: string;
  tagline: string;
  nodes: SysNode[];
  edges: SysEdge[];
};

export const TYPE_LABEL: Record<NodeType, string> = {
  edge: "edge / client",
  compute: "service",
  data: "datastore",
  queue: "stream",
};

export const systems: System[] = [
  {
    id: "ridego",
    name: "RideGo",
    tagline: "event-driven ride matching",
    nodes: [
      { id: "client", label: "client apps", type: "edge", x: 70, y: 100, detail: "Rider & driver apps. Trip requests and live GPS stream over JWT-authenticated WebSockets." },
      { id: "gw", label: "NGINX gateway", type: "edge", x: 235, y: 100, detail: "Per-IP rate limiting at the edge. Tuned with auto workers + keepalive upstream pools — ~8× gateway throughput with zero 502s under load." },
      { id: "trip", label: "trip-service", type: "compute", x: 400, y: 100, detail: "Owns the trip lifecycle. A TOCTOU-safe state machine (compare-and-swap + Redis SETNX) makes double-assignment impossible." },
      { id: "pg", label: "PostgreSQL", type: "data", x: 400, y: 300, detail: "Database-per-service. Durable trip & ride records — each service owns its own schema, no shared tables." },
      { id: "kafka", label: "Kafka (KRaft)", type: "queue", x: 565, y: 100, detail: "ride.requested / ride.offered events. The matching cascade runs asynchronously — the request returns the moment the event is enqueued." },
      { id: "match", label: "matching-service", type: "compute", x: 565, y: 300, detail: "Consumes ride.requested, queries Redis-GEO for nearby drivers, locks one with SETNX, emits ride.offered. Fault-tolerant: NACK redelivery, panic recovery, bounded retry." },
      { id: "geo", label: "Redis GEO", type: "data", x: 660, y: 200, detail: "GEOSEARCH nearest-driver index. Sustained ~12,500 req/s direct (p99 < 50 ms) in k6 load tests on a single host." },
    ],
    edges: [
      { from: "client", to: "gw" },
      { from: "gw", to: "trip" },
      { from: "trip", to: "pg" },
      { from: "trip", to: "kafka" },
      { from: "kafka", to: "match" },
      { from: "match", to: "geo" },
    ],
  },
  {
    id: "payments",
    name: "Payments",
    tagline: "idempotent double-entry ledger",
    nodes: [
      { id: "client", label: "client", type: "edge", x: 70, y: 100, detail: "Sends a payment with an idempotency key. Retries and duplicates are safe — the server replays the original result." },
      { id: "api", label: "PaymentService", type: "compute", x: 235, y: 100, detail: "Orchestrates the hold → settle saga and emits a payments.created counter to Prometheus." },
      { id: "idem", label: "idempotency store", type: "data", x: 235, y: 300, detail: "Durable (merchant, key) claim. Concurrent duplicates conflict on a unique constraint; completed ones replay the stored result — exactly-once semantics." },
      { id: "ledger", label: "double-entry ledger", type: "data", x: 410, y: 100, detail: "Net-zero invariant enforced BOTH in application code and a deferred PostgreSQL constraint trigger. Balances maintained under SELECT … FOR UPDATE with a non-negative guard — no oversell." },
      { id: "psp", label: "PSP", type: "edge", x: 410, y: 300, detail: "authorize() may return CAPTURED or PENDING. Async capture is confirmed later by an HMAC-SHA256-signed webhook, idempotent on the PSP event id." },
      { id: "outbox", label: "transactional outbox", type: "data", x: 565, y: 100, detail: "Events written in the SAME transaction as the state change — no dual-write. A relay publishes them with FOR UPDATE SKIP LOCKED." },
      { id: "kafka", label: "Kafka", type: "queue", x: 660, y: 200, detail: "Payment events. At-least-once delivery from the relay + an idempotent consumer = effectively exactly-once." },
      { id: "consumer", label: "idempotent consumer", type: "compute", x: 565, y: 300, detail: "Dedupes on a processed_events table before acting, so redelivered events are harmless." },
    ],
    edges: [
      { from: "client", to: "api" },
      { from: "api", to: "idem" },
      { from: "api", to: "ledger" },
      { from: "ledger", to: "psp" },
      { from: "ledger", to: "outbox" },
      { from: "outbox", to: "kafka" },
      { from: "kafka", to: "consumer" },
    ],
  },
];
