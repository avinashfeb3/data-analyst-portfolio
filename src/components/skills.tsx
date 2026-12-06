import {
  ChartNoAxesCombined,
  Code2,
  Database,
  Sparkles,
  Table2,
  Workflow,
  Check,
} from "lucide-react";
import { skillGroups, softSkills } from "@/lib/data";

const icons = {
  database: Database,
  table: Table2,
  chart: ChartNoAxesCombined,
  code: Code2,
  workflow: Workflow,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="section relative border-y border-line bg-card/20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal>
            <span className="eyebrow">Capabilities</span>
            <h2 className="section-title max-w-[38rem]">
              A toolkit for the full <span className="text-gradient">analytics workflow.</span>
            </h2>
            <p className="section-copy">
              From querying the source data to shipping an interactive report — these are the
              tools and techniques I use to get from question to insight.
            </p>
          </div>

          <div
            className="flex shrink-0 items-center gap-4 rounded-xl border border-line bg-card/70 px-4 py-3"
            data-reveal
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                Core focus
              </p>
              <p className="mt-1 text-sm font-medium">Business intelligence</p>
            </div>
          </div>
        </div>

        <div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          data-reveal-group
        >
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon as keyof typeof icons] ?? Database;
            return (
              <article
                key={group.title}
                className="card card-hover group overflow-hidden p-5 sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card-2 text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-muted/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-muted">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mt-4 flex flex-col gap-4 rounded-xl border border-line bg-card/60 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
          data-reveal
        >
          <div className="flex items-center gap-3 sm:w-44 sm:flex-none">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-3/10 text-accent-3">
              <Check className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">Ways of working</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                soft skills
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-line bg-background/40 px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent/30 hover:text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
