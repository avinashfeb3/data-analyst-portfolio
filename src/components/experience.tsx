import { ArrowUpRight, Building2, CalendarDays, MapPin } from "lucide-react";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section relative">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal>
            <span className="eyebrow">Experience</span>
            <h2 className="section-title max-w-[36rem]">
              Where I&apos;ve put <span className="text-gradient">analysis to work.</span>
            </h2>
            <p className="section-copy">
              A mix of analytics project work and operational experience — both built around
              accuracy, deadlines and clear communication.
            </p>
          </div>
          <div
            className="flex items-center gap-2 self-start rounded-full border border-line bg-card/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted lg:self-auto"
            data-reveal
          >
            <CalendarDays className="h-3.5 w-3.5 text-accent" />
            2017 — 2026
          </div>
        </div>

        <div className="timeline relative mt-12 space-y-6 md:mt-14 md:space-y-8">
          <span
            data-timeline-line
            className="absolute bottom-3 left-[1.05rem] top-3 w-px origin-top bg-linear-to-b from-accent via-line-strong to-transparent md:left-[1.3rem]"
            aria-hidden="true"
          />

          {experiences.map((experience, index) => (
            <article
              key={`${experience.company}-${experience.role}`}
              className="relative flex gap-4 md:gap-6"
              data-reveal
            >
              <span className="timeline-dot mt-1">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="card card-hover min-w-0 flex-1 p-5 sm:p-6 md:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                        {experience.role}
                      </h3>
                      {index === 0 && (
                        <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                          Most recent
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-accent/80" />
                        {experience.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {experience.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      {experience.period}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] ${
                        experience.type === "Internship"
                          ? "border-accent/20 bg-accent/5 text-accent"
                          : "border-line bg-card-2 text-muted"
                      }`}
                    >
                      {experience.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {experience.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-[0.82rem] leading-6 text-muted"
                    >
                      <span className="mt-[9px] h-1 w-1 flex-none rounded-full bg-accent/70" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-line bg-card/30 px-5 py-4 sm:flex-row sm:items-center"
          data-reveal
        >
          <p className="text-xs leading-5 text-muted">
            Every role added something to the analytics toolkit: process thinking, data accuracy
            and clear reporting.
          </p>
          <a
            href="#projects"
            className="group inline-flex shrink-0 items-center gap-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent"
          >
            View projects
            <ArrowUpRight className="link-arrow h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
