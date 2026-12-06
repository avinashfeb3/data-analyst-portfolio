import { ArrowUpRight, Mail, Phone, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import { CopyEmail } from "@/components/copy-email";
import { GithubIcon } from "@/components/github-icon";
import { LinkedinIcon } from "@/components/linkedin-icon";

export function Contact() {
  return (
    <section id="contact" className="section relative">
      <div className="container-x">
        <div className="contact-glow relative overflow-hidden rounded-[1.75rem] border border-line bg-card/60 shadow-[0_40px_120px_-70px_rgba(45,212,191,0.45)]">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-accent/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-accent-2/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent/5 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
            <div className="p-6 sm:p-9 lg:p-12" data-reveal>
              <span className="eyebrow">Contact</span>
              <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
                Let&apos;s turn your data into{" "}
                <span className="text-gradient">decisions.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-[0.95rem]">
                I&apos;m open to Data Analyst opportunities and analytics work. If you&apos;d like
                to talk dashboards, data or a role, my inbox is open.
              </p>

              <div className="mt-6">
                <span className="availability">
                  <span className="availability-dot" />
                  {profile.availability}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  Connect on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-8 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                <Sparkles className="h-3 w-3 text-accent" />
                Built for data-driven teams
              </p>
            </div>

            <div
              className="relative border-t border-line bg-background/25 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10"
              data-reveal
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    Contact channels
                  </h3>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    Direct lines
                  </p>
                </div>
                <LinkedinIcon className="h-5 w-5 text-accent" />
              </div>

              <div className="mt-5 grid gap-2.5">
                <div className="flex items-start gap-3 rounded-xl border border-line bg-background/40 p-3.5">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent/10 text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block truncate text-sm font-medium transition-colors hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <CopyEmail />
                </div>

                <a
                  href={`tel:${profile.phoneHref}`}
                  className="group flex items-start gap-3 rounded-xl border border-line bg-background/40 p-3.5 transition-colors hover:border-accent/25"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent/10 text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      Phone
                    </p>
                    <p className="mt-1 truncate text-sm font-medium transition-colors group-hover:text-accent">
                      {profile.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-line bg-background/40 p-3.5 transition-colors hover:border-accent/25"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent/10 text-accent">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      LinkedIn
                    </p>
                    <p className="mt-1 flex items-center gap-1 truncate text-sm font-medium transition-colors group-hover:text-accent">
                      View profile
                      <ArrowUpRight className="link-arrow h-3 w-3" />
                    </p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-xl border border-line bg-background/40 p-3.5 transition-colors hover:border-accent/25"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent/10 text-accent">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      GitHub
                    </p>
                    <p className="mt-1 flex items-center gap-1 truncate text-sm font-medium transition-colors group-hover:text-accent">
                      @{profile.githubHandle}
                      <ArrowUpRight className="link-arrow h-3 w-3" />
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
