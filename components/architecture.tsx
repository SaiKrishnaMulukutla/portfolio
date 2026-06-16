"use client";

import { useEffect, useMemo, useState } from "react";
import { Section } from "@/components/primitives";
import { systems, TYPE_LABEL, type NodeType, type SysNode } from "@/lib/systems";

const NODE_W = 140;
const NODE_H = 42;

const typeClass: Record<NodeType, { stroke: string; text: string; dot: string }> = {
  edge: { stroke: "stroke-accent/60", text: "fill-accent", dot: "bg-accent" },
  compute: { stroke: "stroke-compute/60", text: "fill-compute", dot: "bg-compute" },
  data: { stroke: "stroke-data/60", text: "fill-data", dot: "bg-data" },
  queue: { stroke: "stroke-queue/60", text: "fill-queue", dot: "bg-queue" },
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function Architecture() {
  const [sysId, setSysId] = useState(systems[0].id);
  const sys = systems.find((s) => s.id === sysId)!;
  const [sel, setSel] = useState<string>(sys.nodes[0].id);
  const reduced = useReducedMotion();

  // reset selection when system changes
  useEffect(() => setSel(sys.nodes[0].id), [sysId, sys.nodes]);

  const byId = useMemo(
    () => Object.fromEntries(sys.nodes.map((n) => [n.id, n])) as Record<string, SysNode>,
    [sys.nodes],
  );
  const selected = byId[sel] ?? sys.nodes[0];

  return (
    <Section id="architecture" index="01" title="Architecture">
      <p className="mb-6 max-w-2xl text-muted">
        The systems behind the work, mapped. Click any node for the real mechanism — packets show the
        flow of a request as it actually travels.
      </p>

      {/* system toggle */}
      <div className="mb-6 inline-flex rounded-md border border-line bg-surface p-1 font-mono text-sm">
        {systems.map((s) => (
          <button
            key={s.id}
            onClick={() => setSysId(s.id)}
            aria-pressed={s.id === sysId}
            className={`rounded px-3 py-1.5 transition-colors ${
              s.id === sysId ? "bg-accent text-bg" : "text-muted hover:text-text"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* canvas */}
        <div className="relative overflow-hidden rounded-lg border border-line bg-surface/50">
          <div className="bp-grid absolute inset-0 opacity-30" aria-hidden />
          <svg
            viewBox="0 0 720 420"
            className="relative w-full"
            role="group"
            aria-label={`${sys.name} architecture diagram`}
          >
            {/* edges + packets */}
            {sys.edges.map((e, i) => {
              const a = byId[e.from];
              const b = byId[e.to];
              if (!a || !b) return null;
              const id = `${sys.id}-${e.from}-${e.to}`;
              const d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
              return (
                <g key={id}>
                  <path id={id} d={d} fill="none" className="stroke-line-bright" strokeWidth={1.5} />
                  {!reduced && (
                    <circle r={3} className="fill-accent">
                      <animateMotion dur="2.6s" repeatCount="indefinite" begin={`${(i * 0.45).toFixed(2)}s`}>
                        <mpath href={`#${id}`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              );
            })}

            {/* nodes */}
            {sys.nodes.map((n) => {
              const t = typeClass[n.type];
              const isSel = n.id === sel;
              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  aria-label={`${n.label} — ${TYPE_LABEL[n.type]}`}
                  className="cursor-pointer outline-none"
                  onClick={() => setSel(n.id)}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      setSel(n.id);
                    }
                  }}
                  onMouseEnter={() => setSel(n.id)}
                >
                  <rect
                    x={n.x - NODE_W / 2}
                    y={n.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={8}
                    className={`fill-bg transition-all ${t.stroke} ${
                      isSel ? "stroke-2" : ""
                    }`}
                    strokeWidth={isSel ? 2 : 1.25}
                    style={isSel ? { filter: "drop-shadow(0 0 6px rgba(94,234,212,0.25))" } : undefined}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    className={`${t.text} select-none`}
                    style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11.5 }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* detail panel */}
        <aside className="flex flex-col rounded-lg border border-line bg-surface/50 p-5" aria-live="polite">
          <div className="mb-3 flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${typeClass[selected.type].dot}`} />
            <span className="mono-label">{TYPE_LABEL[selected.type]}</span>
          </div>
          <h3 className="font-mono text-lg text-text">{selected.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{selected.detail}</p>

          <div className="mt-auto pt-6">
            <div className="mono-label mb-2">legend</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(TYPE_LABEL) as NodeType[]).map((k) => (
                <span key={k} className="flex items-center gap-1.5 font-mono text-[0.68rem] text-faint">
                  <span className={`h-1.5 w-1.5 rounded-full ${typeClass[k].dot}`} />
                  {TYPE_LABEL[k]}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
