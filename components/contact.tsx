import { profile, links, skills } from "@/lib/content";
import { Section } from "@/components/primitives";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <Section id="about" index="00" title="Profile" className="pb-0">
      <Reveal>
        <div className="grid gap-10 sm:grid-cols-[1fr_1.4fr]">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-1">
            {skills.map((s) => (
              <div key={s.group}>
                <div className="mono-label mb-2">{s.group}</div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span key={it} className="font-mono text-[0.8rem] text-muted">
                      {it}
                      <span className="px-1 text-faint">/</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4 text-muted">
            <p className="text-lg leading-relaxed text-text">
              I&apos;m a backend engineer focused on correctness-critical systems — money movement,
              ledgers, and high-throughput event-driven services.
            </p>
            <p>
              At CoinSwitch I&apos;ve shipped a broker fund-transfer flow on a double-entry ledger,
              owned a custody-platform policy/approval domain, and built reconciliation and
              transfer pipelines across gRPC, Kafka, and AWS SQS/Lambda.
            </p>
            <p>
              Outside work I build systems to learn them deeply — an idempotent payments service on
              a double-entry ledger, and a Kafka-orchestrated ride-hailing backend, both load-tested
              and documented. CGPA 9.51, 500+ LeetCode.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" index="05" title="Contact">
      <Reveal>
        <div className="rounded-lg border border-line bg-surface/60 p-8 sm:p-12">
          <h3 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Building something that needs a backend that won&apos;t drop a transaction?
          </h3>
          <p className="mt-4 max-w-lg text-muted">
            I&apos;m open to backend / SDE roles. Fastest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={links.email}
              className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
            </a>
            {(["github", "linkedin", "leetcode"] as const).map((k) => (
              <a
                key={k}
                href={links[k]}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line bg-surface px-4 py-2 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {k} ↗
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[0.72rem] text-faint">
        <span>
          {profile.name} · {profile.location}
        </span>
        <span>built with Next.js · deployed on Vercel · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
