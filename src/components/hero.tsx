"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowDown, Download, Mail, Phone } from "lucide-react";
import { profile } from "@/lib/data";
import { DashboardPreview, HeroStats } from "@/components/dashboard-preview";
import { GithubIcon } from "@/components/github-icon";
import { LinkedinIcon } from "@/components/linkedin-icon";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!document.querySelector("[data-preloader]")) {
      setReady(true);
      return;
    }

    const start = () => setReady(true);
    window.addEventListener("portfolio:ready", start, { once: true });
    const fallback = window.setTimeout(start, 5000);

    return () => {
      window.removeEventListener("portfolio:ready", start);
      window.clearTimeout(fallback);
    };
  }, []);

  useGSAP(
    () => {
      if (!ready) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const q = gsap.utils.selector(root);
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .from(q(".hero-eyebrow"), { y: 16, autoAlpha: 0, duration: 0.6 })
        .from(q(".hero-kicker"), { y: 16, autoAlpha: 0, duration: 0.6 }, "-=0.35")
        .from(
          q(".hero-title-word"),
          { yPercent: 115, autoAlpha: 0, duration: 1.05, stagger: 0.12 },
          "-=0.35",
        )
        .from(q(".hero-statement"), { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.6")
        .from(q(".hero-copy"), { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.55")
        .from(q(".hero-cta"), { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, "-=0.55")
        .from(q(".hero-socials"), { y: 16, autoAlpha: 0, duration: 0.6 }, "-=0.45")
        .from(q(".hero-stack"), { y: 16, autoAlpha: 0, duration: 0.6 }, "-=0.4")
        .from(
          q(".hero-visual"),
          { y: 50, scale: 0.96, autoAlpha: 0, duration: 1.15 },
          "-=1.15",
        );

      const chartPath = root.current?.querySelector<SVGPathElement>(".hero-chart-line");
      if (chartPath) {
        const length = chartPath.getTotalLength();
        gsap.fromTo(
          chartPath,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", delay: 1.15 },
        );
      }

      gsap.fromTo(
        q(".hero-chart-area"),
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: "power2.out", delay: 1.9 },
      );
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36 lg:pb-28 lg:pt-40"
    >
      <div
        className="glow-orb -right-24 top-10 h-[22rem] w-[22rem] md:h-[34rem] md:w-[34rem]"
        style={{ background: "var(--accent)", opacity: 0.1 }}
        aria-hidden="true"
      />
      <div
        className="glow-orb -left-40 top-1/3 h-[20rem] w-[20rem]"
        style={{ background: "var(--accent-3)", opacity: 0.07 }}
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <div className="hero-eyebrow">
              <span className="availability">
                <span className="availability-dot" />
                {profile.availability}
              </span>
            </div>

            <p className="hero-kicker mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
              <span className="h-px w-8 bg-line-strong" />
              Data Analyst · Delhi, India
            </p>

            <h1
              className="mt-4 whitespace-nowrap font-display text-[clamp(2rem,10.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.055em] lg:text-[clamp(2.6rem,5.2vw,5.2rem)]"
              aria-label="Avinash Singh"
            >
              <span className="inline-flex max-w-full overflow-hidden pb-2" aria-hidden="true">
                <span className="hero-title-word">Avinash</span>
                <span className="hero-title-word text-gradient">&nbsp;Singh.</span>
              </span>
            </h1>

            <h2 className="hero-statement mt-5 max-w-[34rem] font-display text-[clamp(1.5rem,3.2vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.03em]">
              I turn raw data into <span className="text-gradient">clear decisions.</span>
            </h2>

            <p className="hero-copy mt-5 max-w-xl text-[0.95rem] leading-7 text-muted md:text-base">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="hero-cta btn btn-primary">
                Explore my work
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={profile.resume}
                download="Avinash-Singh-Resume.pdf"
                className="hero-cta btn btn-ghost"
              >
                <Download className="h-4 w-4" />
                Download resume
              </a>
            </div>

            <div className="hero-socials mt-7 flex items-center gap-2.5">
              <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                Connect
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="icon-btn"
                aria-label="Send an email"
                title="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="icon-btn"
                aria-label="Call Avinash"
                title="Phone"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>

            <div className="hero-stack">
              <HeroStats />
            </div>
          </div>

          <div className="hero-visual relative min-w-0">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
