// Live idempotency demo, on the Edge. Same guarantee as the Payments project:
// a durable (key → result) claim so retries replay instead of double-charging.
//
// Storage: Upstash Redis REST if UPSTASH_REDIS_REST_URL/TOKEN are set; otherwise
// a best-effort in-memory map (per-instance — fine for a quick demo, not durable).
export const runtime = "edge";

const TTL_S = 120;
const RL_MAX = 20; // requests
const RL_WINDOW_S = 10;

const REST_URL = process.env.UPSTASH_REDIS_REST_URL;
const REST_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const usingRedis = Boolean(REST_URL && REST_TOKEN);

// ---- in-memory fallback ----
type Entry = { value: string; exp: number };
const mem = new Map<string, Entry>();
const memGet = (k: string) => {
  const e = mem.get(k);
  if (!e) return null;
  if (Date.now() > e.exp) {
    mem.delete(k);
    return null;
  }
  return e.value;
};
const memSetNX = (k: string, v: string) => {
  if (memGet(k) !== null) return false;
  mem.set(k, { value: v, exp: Date.now() + TTL_S * 1000 });
  return true;
};

// ---- Upstash REST ----
async function redis(cmd: string[]): Promise<unknown> {
  const res = await fetch(`${REST_URL}/${cmd.map(encodeURIComponent).join("/")}`, {
    headers: { Authorization: `Bearer ${REST_TOKEN}` },
    cache: "no-store",
  });
  const data = (await res.json()) as { result?: unknown };
  return data.result;
}

async function getKey(k: string): Promise<string | null> {
  if (usingRedis) return ((await redis(["GET", k])) as string | null) ?? null;
  return memGet(k);
}
async function setNX(k: string, v: string): Promise<boolean> {
  if (usingRedis) return (await redis(["SET", k, v, "NX", "EX", String(TTL_S)])) === "OK";
  return memSetNX(k, v);
}
async function rateLimited(ip: string): Promise<boolean> {
  if (!usingRedis) return false;
  const k = `pf:rl:${ip}`;
  const n = Number(await redis(["INCR", k]));
  if (n === 1) await redis(["EXPIRE", k, String(RL_WINDOW_S)]);
  return n > RL_MAX;
}

function region(req: Request): string {
  const id = req.headers.get("x-vercel-id") ?? "";
  return id.split(/[:]/)[0] || "local";
}

export async function POST(req: Request) {
  const reg = region(req);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";

  if (await rateLimited(ip)) {
    return Response.json(
      { error: "rate_limited", message: "slow down — per-IP rate limit hit", region: reg },
      { status: 429 },
    );
  }

  let body: { idempotencyKey?: string; amount?: number; currency?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const key = (body.idempotencyKey ?? "").trim();
  if (!key) return Response.json({ error: "missing_idempotency_key" }, { status: 422 });

  const amount = Math.max(1, Math.min(Number(body.amount) || 100, 1_000_000));
  const currency = (body.currency ?? "INR").slice(0, 4).toUpperCase();
  const storeKey = `pf:idem:${key}`;

  const existing = await getKey(storeKey);
  if (existing) {
    return Response.json({ status: "replayed", store: usingRedis ? "redis" : "memory", region: reg, ...JSON.parse(existing) });
  }

  const result = {
    paymentId: `pay_${crypto.randomUUID().replace(/-/g, "").slice(0, 20)}`,
    amount,
    currency,
    paymentStatus: "SUCCEEDED",
    createdAt: new Date().toISOString(),
  };
  await setNX(storeKey, JSON.stringify(result));
  return Response.json({ status: "created", store: usingRedis ? "redis" : "memory", region: reg, ...result }, { status: 201 });
}
