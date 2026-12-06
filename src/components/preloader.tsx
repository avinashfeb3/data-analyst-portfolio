"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const phases = [
  { at: 0, label: "Initialising workspace" },
  { at: 24, label: "Connecting dataset" },
  { at: 52, label: "Cleaning records" },
  { at: 78, label: "Modelling KPIs" },
  { at: 96, label: "Rendering dashboard" },
];

const tools = ["Power BI", "SQL Server", "Python", "Advanced Excel"];

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const phase = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    let cancelled = false;
    let exited = false;
    let progress: gsap.core.Tween | null = null;
    let maxWaitTimer: number | null = null;
    let exitTimer: number | null = null;
    let exitTimeline: gsap.core.Timeline | null = null;
    const context = gsap.context(() => {}, element);

    document.documentElement.classList.add("is-preloading");

    const finish = () => {
      if (cancelled) return;
      document.documentElement.classList.remove("is-preloading");
      setHidden(true);
    };

    const notifyReady = () => {
      window.dispatchEvent(new Event("portfolio:ready"));
    };

    const paint = (value: number) => {
      const rounded = Math.min(100, Math.round(value));
      if (counter.current) counter.current.textContent = String(rounded).padStart(2, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${value / 100})`;
      const current = [...phases].reverse().find((item) => rounded >= item.at) ?? phases[0];
      if (phase.current && phase.current.textContent !== current.label) {
        phase.current.textContent = current.label;
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(100);
      const timer = window.setTimeout(() => {
        notifyReady();
        finish();
      }, 300);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
        document.documentElement.classList.remove("is-preloading");
      };
    }

    let loaded = document.readyState === "complete";

    const exit = () => {
      if (exited || cancelled) return;
      exited = true;
      notifyReady();

      context.add(() => {
        const state = { value: Number(counter.current?.textContent ?? 0) };
        exitTimeline = gsap.timeline({ onComplete: finish });
        exitTimeline
          .to(state, {
            value: 100,
            duration: 0.4,
            ease: "power2.out",
            onUpdate: () => paint(state.value),
          })
          .to(
            ".preloader-inner",
            { y: -18, autoAlpha: 0, duration: 0.35, ease: "power2.in" },
            "<",
          )
          .to(element, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.05");
      });

      // Fail-safe: if frames are throttled (e.g. background tab), never trap the page.
      exitTimer = window.setTimeout(finish, 1600);
    };

    const maybeExit = () => {
      if (loaded) gsap.delayedCall(0.15, exit);
    };

    const onLoad = () => {
      loaded = true;
      maybeExit();
    };

    window.addEventListener("load", onLoad);
    maxWaitTimer = window.setTimeout(() => {
      loaded = true;
      exit();
    }, 2800);

    context.add(() => {
      gsap.from(".preloader-brand, .preloader-meta", {
        y: 14,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      });

      gsap.from(".preloader-copy > *", {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.1,
      });

      gsap.to(".preloader-tick", {
        scaleY: () => gsap.utils.random(0.35, 1),
        duration: 0.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        repeatRefresh: true,
        stagger: { each: 0.07, from: "random" },
      });
    });

    const state = { value: 0 };
    progress = gsap.to(state, {
      value: 88,
      duration: 0.9,
      delay: 0.15,
      ease: "power2.inOut",
      onUpdate: () => paint(state.value),
      onComplete: maybeExit,
    });

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      progress?.kill();
      if (maxWaitTimer !== null) window.clearTimeout(maxWaitTimer);
      if (exitTimer !== null) window.clearTimeout(exitTimer);
      exitTimeline?.kill();
      context.revert();
      document.documentElement.classList.remove("is-preloading");
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={root}
      data-preloader
      className="preloader fixed inset-0 z-[120] overflow-hidden bg-background"
    >
      <div className="preloader-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="glow-orb left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 sm:h-[34rem] sm:w-[34rem]"
        style={{ background: "var(--accent)", opacity: 0.09 }}
        aria-hidden="true"
      />
      <div
        className="glow-orb -right-20 top-0 h-64 w-64"
        style={{ background: "var(--accent-3)", opacity: 0.06 }}
        aria-hidden="true"
      />

      <div className="preloader-shell relative flex h-full flex-col">
        <div className="container-x flex h-16 shrink-0 items-center justify-between border-b border-line/70 md:h-[74px]">
          <div className="preloader-brand flex items-center gap-3">
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-line bg-card-2">
              <span className="absolute inset-0 bg-linear-to-br from-accent/20 to-accent-2/5" />
              <span className="relative flex h-4 items-end gap-[2px]" aria-hidden="true">
                {[6, 12, 8, 16].map((height, index) => (
                  <span
                    key={height}
                    className={`preloader-tick w-[3px] origin-bottom rounded-sm ${
                      index === 3
                        ? "bg-accent-3"
                        : index === 2
                          ? "bg-accent-2"
                          : "bg-accent"
                    }`}
                    style={{ height }}
                  />
                ))}
              </span>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight">
                Avinash Singh
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                Data Analyst
              </span>
            </span>
          </div>

          <span className="preloader-meta font-mono text-[8px] uppercase tracking-[0.18em] text-muted sm:text-[9px]">
            Portfolio / 2026
          </span>
        </div>

        <div className="container-x flex flex-1 items-center">
          <div className="preloader-inner w-full py-10">
            <div className="preloader-copy mx-auto max-w-2xl">
              <p className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent sm:text-[10px]">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                Loading analytics workspace
              </p>
              <p className="mt-5 font-display text-[clamp(2.4rem,7vw,4.8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                Data in.
                <span className="block text-gradient">Decisions out.</span>
              </p>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted">
                A quick moment while the dashboard comes online.
              </p>

              <div className="mt-9 w-full max-w-xl">
                <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.14em]">
                  <span ref={phase} className="truncate text-muted">
                    Initialising workspace
                  </span>
                  <span className="shrink-0 tabular-nums text-foreground">
                    <span ref={counter}>00</span>
                    <span className="text-muted">%</span>
                  </span>
                </div>
                <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-line-strong/40">
                  <span
                    ref={bar}
                    className="block h-full w-full origin-left scale-x-0 bg-linear-to-r from-accent via-accent-2 to-accent-3"
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                  {tools.map((tool) => (
                    <span key={tool} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-accent/60" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="preloader-meta container-x flex h-16 shrink-0 items-center justify-between gap-4 border-t border-line/70 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            Loading portfolio
          </span>
          <span role="status" aria-live="polite" className="sr-only">
            Loading portfolio, please wait.
          </span>
          <span className="hidden sm:inline">Delhi, India</span>
        </div>
      </div>

      <noscript>
        <style>{`[data-preloader]{display:none!important}html.is-preloading{overflow:auto!important}`}</style>
      </noscript>
    </div>
  );
}
