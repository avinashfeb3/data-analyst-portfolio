import Image from "next/image";
import {
  Boxes,
  BriefcaseBusiness,
  Filter,
  GraduationCap,
  Mail,
  MapPin,
  Target,
  ChartNoAxesCombined,
  Database,
} from "lucide-react";
import { profile, quickFacts, workflow } from "@/lib/data";
import { LinkedinIcon } from "@/components/linkedin-icon";

const workflowIcons = {
  database: Database,
  filter: Filter,
  boxes: Boxes,
  chart: ChartNoAxesCombined,
  target: Target,
};

const factIcons = [MapPin, ChartNoAxesCombined, GraduationCap, BriefcaseBusiness];

export function About() {
  return (
    <section id="about" className="section relative">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 xl:gap-20">
          <div data-reveal>
            <div className="relative mx-auto max-w-[24rem] lg:mx-0 lg:max-w-none">
              <div className="avatar-ring rounded-[2rem] p-[1px] shadow-[0_30px_80px_-40px_rgba(45,212,191,0.45)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-card">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src="/avatar.jpg"
                      alt="Avinash Singh"
                      fill
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="object-cover object-center"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#050810] via-[#050810]/20 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                        Portfolio / 2026
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                        Data Analyst
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-[1.7rem]">
                        {profile.name}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/65">
                        <MapPin className="h-3 w-3" />
                        Delhi, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="badge-corner hidden sm:block">
                <p className="font-display text-lg font-semibold leading-none text-foreground">3+</p>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                  years in operations
                </p>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden h-20 w-20 animate-spin-slow rounded-full border border-dashed border-accent/25 sm:block" />
            </div>
          </div>

          <div data-reveal>
            <span className="eyebrow">About me</span>
            <h2 className="section-title">
              Data is only useful when it leads to a <span className="text-gradient">decision.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[0.95rem] leading-7 text-muted">
              <p>
                I&apos;m a Data Analyst with a foundation in computer applications and hands-on
                experience building dashboards in Power BI, cleaning data with Power Query, and
                working with SQL and Python. My projects span HR, sales and customer analytics —
                turning raw datasets into KPIs and views that teams can actually use.
              </p>
              <p>
                Before moving into analytics, I spent three years in operations at Sopra Steria and
                Concentrix, where accuracy, turnaround time and clear communication were part of
                the job. That discipline shapes how I approach data today: check the details,
                understand the context, then tell the story.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {quickFacts.map((fact, index) => {
                const Icon = factIcons[index] ?? Database;
                return (
                  <div key={fact.label} className="flex items-start gap-3 bg-card/90 p-4">
                    <span className="mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-lg bg-accent/10 text-accent">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                        {fact.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-medium text-foreground">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
                <span className="link-arrow">↗</span>
              </a>
              <a
                href={profile.resume}
                download="Avinash-Singh-Resume.pdf"
                className="inline-flex items-center gap-1.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
              >
                Resume
                <span className="link-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24" data-reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Process</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                From raw data to a decision.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A repeatable workflow keeps analysis accurate, explainable and useful to the people
              making the call.
            </p>
          </div>

          <div
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
            data-reveal-group
          >
            {workflow.map((step) => {
              const Icon = workflowIcons[step.icon as keyof typeof workflowIcons] ?? Database;
              return (
                <div
                  key={step.step}
                  className="group relative border-t border-line pt-5 transition-colors hover:border-accent/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-card text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted/60">
                      {step.step}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold">{step.title}</h4>
                  <p className="mt-1.5 text-xs leading-5 text-muted">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
