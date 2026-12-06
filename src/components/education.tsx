import { Award, BadgeCheck, GraduationCap, Sparkles } from "lucide-react";
import { certification, education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="section relative">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div data-reveal>
            <span className="eyebrow">Education &amp; certification</span>
            <h2 className="section-title">
              A foundation built on <span className="text-gradient">learning.</span>
            </h2>
            <p className="section-copy">
              Formal computer applications training, plus a dedicated data analytics
              certification focused on modern BI and AI-assisted analysis.
            </p>

            <article className="relative mt-8 overflow-hidden rounded-2xl border border-accent/25 bg-card p-6 shadow-[0_30px_80px_-50px_rgba(45,212,191,0.5)] sm:p-8">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-accent/15"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-accent/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full bg-accent/5 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                    <BadgeCheck className="h-3 w-3" />
                    Certified
                  </span>
                </div>

                <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  {certification.label}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                  {certification.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  {certification.issuer}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                  {["Data Analytics", "Business Intelligence", "AI-Assisted Analysis"].map(
                    (tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </article>
          </div>

          <div data-reveal>
            <div className="flex items-center justify-between border-b border-line pb-4">
              <h3 className="font-display text-lg font-semibold tracking-tight">
                Academic background
              </h3>
              <GraduationCap className="h-5 w-5 text-accent" />
            </div>

            <div className="relative" data-reveal-group>
              {education.map((item, index) => (
                <div
                  key={item.degree}
                  className="group flex items-start gap-4 border-b border-line py-5 transition-colors last:border-b-0 sm:gap-6 sm:py-6"
                >
                  <div className="w-12 shrink-0 sm:w-16">
                    <span className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {item.year}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
                      {item.level}
                    </p>
                    <h4 className="mt-1.5 font-display text-base font-semibold leading-snug tracking-tight sm:text-lg">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm text-muted">{item.institution}</p>
                  </div>
                  <span className="mt-1 grid h-7 w-7 flex-none place-items-center rounded-full border border-line text-muted/50 transition-colors group-hover:border-accent/30 group-hover:text-accent">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-line bg-card/50 p-4">
              <p className="text-xs leading-6 text-muted">
                <span className="font-medium text-foreground">Continuous learning:</span> I keep
                building on the fundamentals through hands-on dashboards, new datasets and
                AI-assisted analytics workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
