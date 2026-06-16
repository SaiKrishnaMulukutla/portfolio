"use client";

import { useEffect, useRef, useState } from "react";
import { metrics } from "@/lib/content";

function useCountUp(target: number, run: boolean, ms = 1100) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / ms, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return n;
}

function Metric({ m, run }: { m: (typeof metrics)[number]; run: boolean }) {
  const n = useCountUp(m.value, run);
  const display =
    "literal" in m && m.literal
      ? m.literal
      : `${"prefix" in m && m.prefix ? m.prefix : ""}${n.toLocaleString()}${"suffix" in m && m.suffix ? m.suffix : ""}`;
  return (
    <div className="group relative border-line p-5 sm:border-l first:border-l-0">
      <div className="flex items-baseline gap-1.5">
        <span className="font-mono text-3xl font-semibold tabular-nums text-text sm:text-4xl">
          {display}
        </span>
        {m.unit && <span className="font-mono text-sm text-accent">{m.unit}</span>}
      </div>
      <div className="mt-2 text-sm text-muted">{m.label}</div>
      <div className="mt-1 font-mono text-[0.7rem] text-faint">{m.note}</div>
    </div>
  );
}

export function MetricsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
    >
      {metrics.map((m) => (
        <div key={m.label} className="bg-surface">
          <Metric m={m} run={run} />
        </div>
      ))}
    </div>
  );
}
