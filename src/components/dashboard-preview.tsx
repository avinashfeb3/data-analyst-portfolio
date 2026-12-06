"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Check, TrendingDown, TrendingUp } from "lucide-react";

const kpis = [
  { label: "Customers", value: "7043", suffix: "", decimals: 0, caption: "full dataset", tone: "accent" },
  { label: "Churn rate", value: "26.5", suffix: "%", decimals: 1, caption: "target metric", tone: "danger" },
  { label: "Retained", value: "73.5", suffix: "%", decimals: 1, caption: "active base", tone: "success" },
];

const drivers = [
  { label: "Month-to-month", width: "88%" },
  { label: "Fiber optic", width: "66%" },
  { label: "Electronic check", width: "52%" },
];

export function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none" aria-hidden="true">
      <div
        className="glow-orb -right-8 -top-8 h-48 w-48 opacity-70"
        style={{ background: "var(--accent)", opacity: 0.12 }}
      />

      <div className="dashboard-shell noise">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
            <span className="ml-2 font-mono text-[9px] tracking-wide text-muted">
              customer_intelligence.pbix
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-success">
            <span className="h-1 w-1 animate-blink rounded-full bg-success" />
            Live
          </span>
        </div>

        <div className="flex">
          <div className="hidden w-11 flex-col items-center gap-4 border-r border-line py-5 sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent/15 text-accent">
              <span className="flex h-3 items-end gap-[2px]">
                <span className="h-1.5 w-[2px] rounded-sm bg-current" />
                <span className="h-3 w-[2px] rounded-sm bg-current" />
                <span className="h-2 w-[2px] rounded-sm bg-current" />
              </span>
            </span>
            {["grid", "chart", "users", "gear"].map((item) => (
              <span
                key={item}
                className={`h-1.5 w-1.5 rounded-full ${item === "chart" ? "bg-accent" : "bg-line-strong"}`}
              />
            ))}
          </div>

          <div className="min-w-0 flex-1 p-3.5 sm:p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent">
                  Customer intelligence
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-foreground sm:text-base">
                  Churn &amp; retention overview
                </p>
              </div>
              <span className="rounded-md border border-line bg-card-2 px-2 py-1 font-mono text-[8px] text-muted">
                FY 2026
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="kpi-card">
                  <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted sm:text-[8px]">
                    {kpi.label}
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold leading-none tracking-tight sm:text-lg">
                    <span
                      data-counter={kpi.value}
                      data-suffix={kpi.suffix}
                      data-decimals={kpi.decimals}
                    >
                      {kpi.decimals
                        ? `${Number(kpi.value).toFixed(kpi.decimals)}${kpi.suffix}`
                        : Number(kpi.value).toLocaleString("en-US")}
                    </span>
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[7px] text-muted sm:text-[8px]">
                    {kpi.tone === "danger" ? (
                      <TrendingDown className="h-2.5 w-2.5 text-danger" />
                    ) : kpi.tone === "success" ? (
                      <TrendingUp className="h-2.5 w-2.5 text-success" />
                    ) : (
                      <span className="h-1 w-1 rounded-full bg-accent" />
                    )}
                    {kpi.caption}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-line bg-card/60 p-3">
              <div className="mb-1 flex items-center justify-between">
                <p className="text-[9px] font-medium text-foreground">Retention trend</p>
                <div className="flex items-center gap-3 font-mono text-[7px] text-muted">
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> retained
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-danger" /> churn
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 520 150"
                className="h-[102px] w-full sm:h-[138px]"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent-2)" />
                  </linearGradient>
                  <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.23" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="chart-grid">
                  {[24, 56, 88, 120].map((y) => (
                    <line key={y} x1="0" y1={y} x2="520" y2={y} />
                  ))}
                </g>
                <path
                  d="M0 124 C28 120 44 100 68 103 S108 112 132 92 S174 74 198 84 S238 96 262 68 S302 46 328 58 S366 78 392 52 S432 32 458 39 S500 28 520 18 L520 150 L0 150 Z"
                  fill="url(#heroArea)"
                  className="hero-chart-area"
                />
                <path
                  d="M0 124 C28 120 44 100 68 103 S108 112 132 92 S174 74 198 84 S238 96 262 68 S302 46 328 58 S366 78 392 52 S432 32 458 39 S500 28 520 18"
                  stroke="url(#heroLine)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="hero-chart-line"
                  fill="none"
                />
                <circle cx="520" cy="18" r="3.5" fill="var(--accent-2)">
                  <animate attributeName="r" values="3;5;3" dur="2.4s" repeatCount="indefinite" />
                </circle>
                <circle cx="520" cy="18" r="8" fill="var(--accent-2)" opacity="0.15" />
              </svg>

              <div className="mt-1 flex justify-between font-mono text-[6.5px] text-muted sm:text-[7px]">
                {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-[auto_1fr] gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-line bg-card/60 p-2.5">
                <div className="relative h-14 w-14 flex-none sm:h-16 sm:w-16">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="var(--border-strong)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="63.2 238.7"
                      opacity="0.9"
                    />
                  </svg>
                  <div className="absolute inset-0 grid place-items-center text-center">
                    <div>
                      <p className="font-display text-[10px] font-semibold leading-none">26.5%</p>
                      <p className="mt-0.5 font-mono text-[5px] uppercase tracking-wider text-muted">
                        churn
                      </p>
                    </div>
                  </div>
                </div>
                <div className="hidden space-y-1.5 sm:block">
                  <p className="font-mono text-[7px] uppercase tracking-wider text-muted">
                    Customer base
                  </p>
                  <p className="flex items-center gap-1.5 text-[8px] text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" /> Retained 73.5%
                  </p>
                  <p className="flex items-center gap-1.5 text-[8px] text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-danger" /> Churned 26.5%
                  </p>
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-line bg-card/60 p-2.5">
                <p className="mb-2 text-[8px] font-medium text-foreground">Churn drivers</p>
                <div className="space-y-2">
                  {drivers.map((driver) => (
                    <div key={driver.label}>
                      <div className="mb-1 flex justify-between text-[6.5px] text-muted sm:text-[7px]">
                        <span>{driver.label}</span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-line-strong/50">
                        <span
                          className="block h-full rounded-full bg-linear-to-r from-accent to-accent-2"
                          style={{ width: driver.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[7px] text-muted">
          <span>Source: Customer Churn Analysis</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 animate-blink rounded-full bg-success" />
            refreshed 2m ago
          </span>
        </div>
      </div>

      <div className="absolute -left-6 top-24 z-20 hidden animate-float items-center gap-2.5 rounded-xl border border-line-strong bg-card/90 px-3 py-2.5 shadow-xl backdrop-blur-md xl:flex">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-success/15 text-success">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[10px] font-semibold leading-tight">Data cleaned</p>
          <p className="font-mono text-[7px] text-muted">7K+ rows ready</p>
        </div>
      </div>

      <div className="absolute -right-5 bottom-24 z-20 hidden animate-float-slow rounded-xl border border-line-strong bg-card/90 px-3 py-2.5 shadow-xl backdrop-blur-md xl:block">
        <p className="font-mono text-[7px] uppercase tracking-wider text-muted">Power BI</p>
        <div className="mt-2 flex items-end gap-1">
          {[35, 62, 48, 82, 58, 94].map((height, index) => (
            <span
              key={index}
              className="w-1.5 rounded-sm bg-linear-to-t from-accent/30 to-accent"
              style={{ height: `${height * 0.22}px` }}
            />
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1 text-[8px] font-medium">
          3 dashboards
          <ArrowUpRight className="h-2.5 w-2.5 text-accent" />
        </p>
      </div>
    </div>
  );
}

export function HeroStats() {
  return (
    <div
      className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
      style={{ "--hero-stats": "1" } as CSSProperties}
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">Core stack</span>
      {["Power BI", "SQL Server", "Python", "Advanced Excel"].map((tool) => (
        <span key={tool} className="flex items-center gap-2 text-xs text-muted">
          <span className="h-1 w-1 rounded-full bg-accent/70" />
          {tool}
        </span>
      ))}
    </div>
  );
}
