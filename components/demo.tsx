"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/primitives";

type Attempt = {
  status: "created" | "replayed" | "error";
  paymentId?: string;
  amount?: number;
  currency?: string;
  region?: string;
  store?: string;
  latency: number;
  message?: string;
};

export function Demo() {
  const [key, setKey] = useState("");
  const [amount, setAmount] = useState(100);
  const [log, setLog] = useState<Attempt[]>([]);
  const [busy, setBusy] = useState(false);

  const newKey = () =>
    setKey(
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    );

  useEffect(() => {
    newKey();
  }, []);

  async function fire() {
    setBusy(true);
    const t0 = performance.now();
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idempotencyKey: key, amount, currency: "INR" }),
      });
      const latency = Math.round(performance.now() - t0);
      const d = await res.json();
      setLog((l) =>
        [
          {
            status: res.ok ? (d.status as Attempt["status"]) : "error",
            paymentId: d.paymentId,
            amount: d.amount,
            currency: d.currency,
            region: d.region,
            store: d.store,
            latency,
            message: d.message ?? d.error,
          },
          ...l,
        ].slice(0, 6),
      );
    } catch {
      setLog((l) => [{ status: "error", latency: Math.round(performance.now() - t0), message: "request failed" }, ...l]);
    } finally {
      setBusy(false);
    }
  }

  const badge = (s: Attempt["status"]) =>
    s === "created"
      ? "border-compute/40 text-compute"
      : s === "replayed"
        ? "border-queue/40 text-queue"
        : "border-red-500/40 text-red-400";

  return (
    <Section id="demo" index="04" title="Live Demo">
      <div className="mb-6 flex items-center gap-2">
        <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="mono-label">idempotency playground — running on a vercel edge function</span>
      </div>
      <p className="mb-8 max-w-2xl text-muted">
        Create a payment, then fire the <span className="text-text">same idempotency key</span> again — the
        server <span className="text-text">replays</span> the original result instead of charging twice. The
        exact guarantee from the Payments service, live in your browser. Change the key for a fresh payment.
      </p>

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        {/* controls */}
        <div className="rounded-lg border border-line bg-surface/60 p-5">
          <label className="mono-label mb-2 block">idempotency-key</label>
          <div className="flex gap-2">
            <input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="min-w-0 flex-1 rounded border border-line bg-bg px-2.5 py-1.5 font-mono text-[0.72rem] text-text outline-none focus:border-accent"
              spellCheck={false}
            />
            <button
              onClick={newKey}
              title="new key"
              className="rounded border border-line px-2.5 font-mono text-sm text-muted hover:border-accent hover:text-accent"
            >
              ↻
            </button>
          </div>

          <label className="mono-label mt-4 mb-2 block">amount (minor units)</label>
          <input
            type="number"
            value={amount}
            min={1}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full rounded border border-line bg-bg px-2.5 py-1.5 font-mono text-sm text-text outline-none focus:border-accent"
          />

          <button
            onClick={fire}
            disabled={busy || !key}
            className="mt-5 w-full rounded-md bg-accent px-4 py-2.5 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            {busy ? "POST /api/pay …" : "POST /api/pay"}
          </button>
          <p className="mt-3 font-mono text-[0.68rem] leading-relaxed text-faint">
            1st call → <span className="text-compute">201 created</span>. Same key again →{" "}
            <span className="text-queue">200 replayed</span> (identical id).
          </p>
        </div>

        {/* response log */}
        <div className="rounded-lg border border-line bg-surface/60 p-5">
          <div className="mono-label mb-3">response log</div>
          {log.length === 0 ? (
            <div className="flex h-full min-h-32 items-center justify-center font-mono text-sm text-faint">
              fire a request to see the response →
            </div>
          ) : (
            <ul className="space-y-2">
              {log.map((a, i) => (
                <li
                  key={i}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded border border-line bg-bg/60 px-3 py-2 font-mono text-[0.72rem]"
                >
                  <span className={`rounded border px-1.5 py-0.5 uppercase ${badge(a.status)}`}>{a.status}</span>
                  {a.paymentId && <span className="text-text">{a.paymentId}</span>}
                  {a.message && <span className="text-red-400">{a.message}</span>}
                  <span className="ml-auto text-faint">
                    {a.region && `${a.region} · `}
                    {a.store && `${a.store} · `}
                    {a.latency}ms
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
