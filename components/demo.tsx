import { Section } from "@/components/primitives";
import { Reveal } from "@/components/reveal";

// Placeholder — wired to a live Vercel Edge Function + Redis in M3.
export function Demo() {
  return (
    <Section id="demo" index="04" title="Live Demo">
      <Reveal>
        <div className="rounded-lg border border-line bg-surface/60 p-8 sm:p-10">
          <div className="mono-label mb-3 flex items-center gap-2">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            idempotency playground
          </div>
          <h3 className="text-2xl font-semibold tracking-tight">Run an idempotent payment, live.</h3>
          <p className="mt-3 max-w-xl text-muted">
            Create a payment with an idempotency key, then fire the same key again — and watch the
            server replay the original result instead of charging twice. The exact guarantee from
            the payments service, running here on a Vercel Edge Function.
          </p>
          <p className="mt-4 font-mono text-[0.72rem] text-faint">◇ wiring the live endpoint</p>
        </div>
      </Reveal>
    </Section>
  );
}
