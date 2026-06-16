import { Section } from "@/components/primitives";
import { Reveal } from "@/components/reveal";

// Static preview — upgraded to an interactive React Flow canvas in M2.
const nodes = [
  { label: "client", kind: "edge" },
  { label: "API", kind: "compute" },
  { label: "ledger", kind: "data" },
  { label: "outbox", kind: "data" },
  { label: "Kafka", kind: "queue" },
  { label: "consumer", kind: "compute" },
];

const kindColor: Record<string, string> = {
  edge: "text-accent border-accent/40",
  compute: "text-compute border-compute/40",
  data: "text-data border-data/40",
  queue: "text-queue border-queue/40",
};

export function Architecture() {
  return (
    <Section id="architecture" index="01" title="Architecture">
      <Reveal>
        <p className="mb-8 max-w-2xl text-muted">
          The systems behind the work, mapped. Every transfer is a balanced set of postings; events
          reach Kafka through a transactional outbox with idempotent consumers — effectively
          exactly-once.
        </p>
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface/60 p-6 font-mono text-sm sm:p-10">
          {nodes.map((n, i) => (
            <div key={n.label} className="flex items-center gap-3">
              <span className={`rounded-md border bg-bg px-3 py-1.5 ${kindColor[n.kind]}`}>
                {n.kind === "data" ? `(${n.label})` : n.kind === "queue" ? `[[${n.label}]]` : n.label}
              </span>
              {i < nodes.length - 1 && <span className="text-faint">→</span>}
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.72rem] text-faint">
          ◇ interactive canvas — hover any node for the real mechanism (shipping in this build)
        </p>
      </Reveal>
    </Section>
  );
}
