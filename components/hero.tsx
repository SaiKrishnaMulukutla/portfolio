import { profile, links } from "@/lib/content";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-sm font-medium text-accent">{value}</span>
      <span className="font-mono text-[0.7rem] text-faint">{label}</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-5xl px-6 pt-36 pb-16 sm:pt-44">
      <div className="rise mono-label flex items-center gap-2.5" style={{ animationDelay: "0ms" }}>
        <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        system online — open to backend / SDE roles
      </div>

      <h1
        className="rise mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl"
        style={{ animationDelay: "80ms" }}
      >
        {profile.name}
      </h1>

      <p
        className="rise mt-5 max-w-2xl text-lg text-muted sm:text-xl"
        style={{ animationDelay: "160ms" }}
      >
        <span className="text-text">{profile.role}</span> — {profile.tagline.toLowerCase()}.{" "}
        {profile.blurb}
      </p>

      <div
        className="rise mt-8 flex flex-wrap items-center gap-3"
        style={{ animationDelay: "240ms" }}
      >
        <a
          href="#architecture"
          className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
        >
          explore the systems →
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-line bg-surface px-4 py-2 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-accent"
        >
          github ↗
        </a>
        <span className="hidden items-center gap-1.5 font-mono text-[0.7rem] text-faint sm:flex">
          press
          <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 text-text">⌘ K</kbd>
          to navigate
        </span>
      </div>

      <div
        className="rise mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6"
        style={{ animationDelay: "320ms" }}
      >
        <Stat value="~12,500 req/s" label="geospatial match" />
        <Stat value="p99 < 50ms" label="under load" />
        <Stat value="exactly-once" label="event delivery" />
        <Stat value="0" label="oversells / double-charges" />
      </div>
    </section>
  );
}
