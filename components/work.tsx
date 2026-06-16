import { projects, type Project } from "@/lib/content";
import { Section, Pill } from "@/components/primitives";
import { Reveal } from "@/components/reveal";

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={i * 80}>
      <article className="group relative overflow-hidden rounded-lg border border-line bg-surface/60 p-6 transition-colors hover:border-line-bright sm:p-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent transition-all group-hover:via-accent/60" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mono-label mb-2">{p.kind}</div>
            <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
          </div>
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded border border-line px-3 py-1.5 font-mono text-[0.78rem] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            repo ↗
          </a>
        </div>

        <p className="mt-4 max-w-2xl text-muted">{p.summary}</p>

        <ul className="mt-5 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-4">
          {p.stats.map((s) => (
            <div key={s.label} className="bg-surface px-3 py-2.5">
              <div className="font-mono text-sm font-medium tabular-nums text-accent">{s.value}</div>
              <div className="mt-0.5 font-mono text-[0.66rem] uppercase tracking-wide text-faint">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Pill key={s}>{s}</Pill>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  return (
    <Section id="work" index="02" title="Selected Work">
      <div className="space-y-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
}
