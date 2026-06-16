// Single source of truth for site content. Every number here is real / measured.

export const profile = {
  name: "Mulukutla Sai Krishna",
  shortName: "Sai Krishna",
  role: "Backend Engineer",
  tagline: "Payments, ledgers & distributed systems",
  location: "Bangalore, India",
  email: "saikrishnamulukutla@gmail.com",
  blurb:
    "I build money-movement and high-throughput backends — double-entry ledgers, idempotent payment flows, event-driven services. Currently at CoinSwitch, one of India's largest crypto exchanges.",
} as const;

export const links = {
  github: "https://github.com/saikrishnamulukutla",
  linkedin: "https://www.linkedin.com/in/saikrishnamulukutla/",
  leetcode: "https://leetcode.com/u/saikrishnamulukutla",
  email: `mailto:${profile.email}`,
  resume: "/resume.pdf",
} as const;

// Headline metrics — all measured (k6 load tests) or factual.
export const metrics = [
  { value: 12500, suffix: "+", unit: "req/s", label: "geospatial match throughput", note: "single 8-vCPU host, 0 errors" },
  { value: 50, prefix: "<", unit: "ms", label: "p99 latency", note: "nearest-driver query under load" },
  { value: 0, unit: "", label: "oversells / double-charges", note: "verified under 100-thread concurrency", literal: "ZERO" },
  { value: 500, suffix: "+", unit: "", label: "LeetCode problems", note: "data structures & algorithms" },
] as const;

export type Project = {
  id: string;
  name: string;
  kind: string;
  stack: string[];
  repo: string;
  summary: string;
  highlights: string[];
  stats: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "ridego",
    name: "Distributed Ride-Hailing Backend",
    kind: "Kafka-orchestrated, event-driven matching",
    stack: ["Go", "Kafka", "Redis", "PostgreSQL", "WebSocket", "NGINX", "Docker"],
    repo: "https://github.com/saikrishnamulukutla/uber",
    summary:
      "Six Go microservices coordinating over Kafka (KRaft), each owning its own database. Redis-GEO nearest-driver matching with a TOCTOU-safe trip state machine to prevent double-assignment.",
    highlights: [
      "Compare-and-swap state transitions + Redis SETNX locks stop double-matching under load",
      "Fault-tolerant Kafka consumer: NACK redelivery, panic recovery, bounded retry",
      "Real-time GPS tracking over JWT-authenticated WebSockets",
      "Tuned NGINX (auto workers + keepalive upstream pools) — eliminated 502s, ~8× gateway throughput",
    ],
    stats: [
      { label: "throughput (direct)", value: "~12,500 req/s" },
      { label: "throughput (gateway)", value: "~8,000 req/s" },
      { label: "p99 latency", value: "< 50 ms" },
      { label: "errors @ 100 VUs", value: "0" },
    ],
  },
  {
    id: "payments",
    name: "Payments + Double-Entry Wallet",
    kind: "Idempotent, ledger-backed payment processing",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "Kafka", "Docker"],
    repo: "https://github.com/saikrishnamulukutla/payments-wallet-service",
    summary:
      "An immutable double-entry ledger enforcing the net-zero invariant in both application code and a deferred PostgreSQL constraint trigger. Replay-safe APIs and a hold → settle saga over a transactional outbox to Kafka.",
    highlights: [
      "Net-zero invariant enforced in code AND a deferred Postgres constraint trigger",
      "Idempotency keys + lock → external-call → settle saga with compensating reversals",
      "Transactional outbox → Kafka with idempotent consumers (effectively exactly-once)",
      "Verified: 100-thread no-oversell test + 50-thread idempotency test (one charge, rest replayed)",
    ],
    stats: [
      { label: "throughput", value: "~74 payments/s" },
      { label: "p99 latency", value: "~0.6 s" },
      { label: "oversells", value: "0" },
      { label: "delivery", value: "exactly-once" },
    ],
  },
];

export type Experience = {
  org: string;
  role: string;
  period: string;
  context: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    org: "CoinSwitch",
    role: "SDE Intern",
    period: "Jan 2026 — Present",
    context: "~19M-user crypto exchange · Bangalore",
    points: [
      "Shipped a broker-scoped exchange fund-transfer flow on the institutional backend (CSX), moving real customer funds across brokers' books on a double-entry ledger — via a new gRPC RPC + REST endpoint.",
      "Hardened authorization by deriving broker identity from the authenticated request context, not the payload — closing a vector to debit another broker's books.",
      "Owned the transaction-policy domain on the DigiVault custody platform: per-workspace limits, INR/USD forex, MFA + email-OTP approvals, and a fail-closed high-value control.",
      "Built a Fireblocks-to-ledger reconciliation CronJob (Kubernetes) that flags custody-vs-ledger drift before it reaches customer books.",
      "Built a broker → exchange transfer path (Niffler) on SQS/Lambda with per-broker secret isolation and PagerDuty alerting; carried on-call and remediated Wiz-flagged CVEs.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["Go", "Java", "Python", "SQL"] },
  { group: "Backend", items: ["REST", "gRPC / Protobuf", "Microservices", "Event-Driven", "Concurrency"] },
  { group: "Data & Messaging", items: ["PostgreSQL", "Redis", "Kafka", "AWS SQS"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "NGINX", "AWS Lambda", "CI/CD"] },
  { group: "Security", items: ["JWT / JWS", "HMAC / RSA", "MFA / OTP", "least-privilege"] },
  { group: "Observability", items: ["Grafana", "Prometheus", "Kibana", "Last9"] },
] as const;

export const nav = [
  { id: "architecture", label: "Architecture", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "demo", label: "Live Demo", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;
