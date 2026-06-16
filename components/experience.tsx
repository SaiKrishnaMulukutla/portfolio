import { experience } from "@/lib/content";
import { Section } from "@/components/primitives";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <div className="space-y-10">
        {experience.map((job) => (
          <Reveal key={job.org}>
            <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
              <div className="sm:border-l sm:border-line sm:pl-5">
                <div className="text-lg font-semibold">{job.org}</div>
                <div className="text-sm text-muted">{job.role}</div>
                <div className="mt-2 font-mono text-[0.72rem] text-faint">{job.period}</div>
                <div className="mt-1 font-mono text-[0.72rem] text-faint">{job.context}</div>
              </div>
              <ul className="space-y-3">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
