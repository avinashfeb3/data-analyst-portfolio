import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { GithubIcon } from "@/components/github-icon";
import { LinkedinIcon } from "@/components/linkedin-icon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-card/20">
      <div className="container-x py-10 md:py-12">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
          <div>
            <Link href="#home" className="inline-flex items-center gap-3" aria-label="Back to top">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-line bg-card-2">
                <span className="flex h-4 items-end gap-[2px]" aria-hidden="true">
                  <span className="h-1.5 w-[3px] rounded-sm bg-accent/70" />
                  <span className="h-3 w-[3px] rounded-sm bg-accent" />
                  <span className="h-2 w-[3px] rounded-sm bg-accent-2" />
                  <span className="h-4 w-[3px] rounded-sm bg-accent-3" />
                </span>
              </span>
              <span>
                <span className="block font-display text-sm font-semibold">Avinash Singh</span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  Data Analyst
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Turning raw data into dashboards, insights and decisions that move the business
              forward.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="icon-btn"
                aria-label="Send an email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a href={`tel:${profile.phoneHref}`} className="icon-btn" aria-label="Call Avinash">
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Navigate
              </p>
              <ul className="mt-3 space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-sm text-muted transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Get in touch
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-block break-all py-1 text-sm text-muted transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="inline-block py-1 text-sm text-muted transition-colors hover:text-accent"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li className="text-sm text-muted">Delhi, India</li>
              </ul>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                Open to work
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] tracking-[0.06em] text-muted">
            © {new Date().getFullYear()} Avinash Singh. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted/70">
              Next.js · Tailwind · GSAP
            </p>
            <Link
              href="#home"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/30 hover:text-accent"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
