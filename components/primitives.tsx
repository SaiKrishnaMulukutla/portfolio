import type { ReactNode } from "react";

export function Section({
  id,
  index,
  title,
  children,
  className = "",
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-5xl scroll-mt-24 px-6 py-20 sm:py-28 ${className}`}>
      <SectionHeading index={index} title={title} />
      {children}
    </section>
  );
}

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="mono-label text-accent">{index}</span>
      <span className="h-px w-8 bg-line-bright" />
      <h2 className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-muted">
        {title}
      </h2>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[0.7rem] text-muted">
      {children}
    </span>
  );
}
