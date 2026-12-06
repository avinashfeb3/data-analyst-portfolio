import type { CSSProperties } from "react";

type PreviewType = "hr" | "sales" | "churn";

const accents: Record<PreviewType, string> = {
  hr: "#a78bfa",
  sales: "#38bdf8",
  churn: "#2dd4bf",
};

function WindowBar({ file, tag }: { file: string; tag: string }) {
  return (
    <div className="preview-bar flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-danger/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-warning/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-success/60" />
      </div>
      <span className="truncate font-mono text-[8px] tracking-wide text-muted">{file}</span>
      <span className="preview-tag">{tag}</span>
    </div>
  );
}

function MiniKpi({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-card-2/60 px-2 py-1.5">
      <p className="truncate font-mono text-[6px] uppercase tracking-[0.1em] text-muted sm:text-[7px]">
        {label}
      </p>
      <p className="mt-0.5 font-display text-[13px] font-semibold leading-none tracking-tight sm:text-sm">
        {value}
      </p>
      {note && (
        <p className="mt-0.5 truncate font-mono text-[5.5px] text-muted sm:text-[6px]">{note}</p>
      )}
    </div>
  );
}

function TrendLine({ type, height = 66 }: { type: PreviewType; height?: number }) {
  return (
    <svg
      viewBox="0 0 300 90"
      className="w-full"
      style={{ height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`preview-line-${type}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accents[type]} stopOpacity="0.55" />
          <stop offset="100%" stopColor={accents[type]} />
        </linearGradient>
        <linearGradient id={`preview-area-${type}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accents[type]} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accents[type]} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="chart-grid">
        {[18, 45, 72].map((y) => (
          <line key={y} x1="0" y1={y} x2="300" y2={y} />
        ))}
      </g>
      <path
        d="M0 76 C20 72 36 54 56 58 S92 70 112 50 S150 32 172 42 S210 54 230 32 S268 18 300 12 L300 90 L0 90 Z"
        fill={`url(#preview-area-${type})`}
      />
      <path
        d="M0 76 C20 72 36 54 56 58 S92 70 112 50 S150 32 172 42 S210 54 230 32 S268 18 300 12"
        fill="none"
        stroke={`url(#preview-line-${type})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="300" cy="12" r="2.5" fill={accents[type]} />
    </svg>
  );
}

function HrPreview() {
  return (
    <div className="preview-window">
      <WindowBar file="hr_analytics.pbix" tag="Power BI" />
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[9px] font-semibold text-foreground">People overview</p>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[6px] text-muted">
            2021
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <MiniKpi label="Headcount" value="1,470" note="employees" />
          <MiniKpi label="Attrition" value="16.1%" note="overall" />
          <MiniKpi label="Tenure" value="7.0 yrs" note="average" />
        </div>

        <div className="mt-2 grid grid-cols-[1fr_5.2rem] gap-2">
          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
                Workforce trend
              </p>
              <span className="font-mono text-[5.5px] text-success">+4.2%</span>
            </div>
            <div className="-mb-1 mt-1">
              <TrendLine type="hr" height={54} />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <p className="text-center font-mono text-[6px] uppercase tracking-[0.08em] text-muted">
              Attrition
            </p>
            <div className="relative mx-auto mt-1.5 h-11 w-11">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="13"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke={accents.hr}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray="38.4 238.7"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-[8px] font-semibold">
                16.1%
              </span>
            </div>
            <p className="mt-1 text-center font-mono text-[5px] text-muted">attrition rate</p>
          </div>
        </div>

        <div className="mt-2 rounded-lg border border-line bg-card-2/40 p-2">
          <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
            Attrition by department
          </p>
          <div className="mt-1.5 space-y-1.5">
            {[
              { name: "Sales", width: "78%" },
              { name: "R&D", width: "52%" },
              { name: "HR", width: "26%" },
            ].map((row) => (
              <div key={row.name} className="flex items-center gap-2">
                <span className="w-7 text-[6px] text-muted">{row.name}</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong/40">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: row.width,
                      background: `linear-gradient(90deg, ${accents.hr}55, ${accents.hr})`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between border-t border-line px-3 py-1.5 font-mono text-[6px] text-muted">
        <span>People analytics</span>
        <span>Illustrative preview</span>
      </div>
    </div>
  );
}

function SalesPreview() {
  const bars = [42, 58, 47, 74, 62, 88, 70, 96, 82, 76, 90, 66];
  return (
    <div className="preview-window">
      <WindowBar file="sales_dashboard.pbix" tag="Power BI" />
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[9px] font-semibold text-foreground">Sales performance</p>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[6px] text-muted">
            FY 2025
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <MiniKpi label="Sales" value="$2.3M" note="total revenue" />
          <MiniKpi label="Profit" value="$286K" note="overall" />
          <MiniKpi label="Orders" value="9,994" note="transactions" />
        </div>

        <div className="mt-2 rounded-lg border border-line bg-card-2/40 p-2">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
              Monthly sales
            </p>
            <div className="flex items-center gap-2 font-mono text-[5.5px] text-muted">
              <span className="flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-accent-2" /> sales
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-accent-3" /> profit
              </span>
            </div>
          </div>
          <div className="mt-2 flex h-[62px] items-end gap-1">
            {bars.map((height, index) => (
              <div key={index} className="flex flex-1 items-end gap-[2px]">
                <span
                  className="w-full rounded-sm"
                  style={{
                    height: `${height * 0.62}%`,
                    background: `linear-gradient(to top, ${accents.sales}35, ${accents.sales})`,
                  }}
                />
                <span
                  className="w-full rounded-sm bg-accent-3/50"
                  style={{ height: `${height * 0.28}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 grid grid-cols-[1.2fr_0.8fr] gap-2">
          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
              Regional performance
            </p>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              {[
                { label: "West", span: "col-span-1 row-span-2", opacity: 0.85 },
                { label: "East", span: "col-span-1", opacity: 0.55 },
                { label: "Central", span: "col-span-1", opacity: 0.35 },
              ].map((region) => (
                <div
                  key={region.label}
                  className={`grid place-items-center rounded border border-white/5 py-2 text-[6px] font-medium text-white ${region.span}`}
                  style={{ background: `${accents.sales}${Math.round(region.opacity * 255).toString(16)}` }}
                >
                  {region.label}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
              Profit trend
            </p>
            <div className="mt-1">
              <TrendLine type="sales" height={42} />
            </div>
            <p className="mt-0.5 font-mono text-[5px] text-muted">by month</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between border-t border-line px-3 py-1.5 font-mono text-[6px] text-muted">
        <span>Sales &amp; profitability</span>
        <span>Illustrative preview</span>
      </div>
    </div>
  );
}

function ChurnPreview() {
  return (
    <div className="preview-window">
      <WindowBar file="churn_analysis.pbix" tag="Power BI" />
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[9px] font-semibold text-foreground">Customer churn overview</p>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[6px] text-muted">
            All segments
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <MiniKpi label="Customers" value="7,043" note="tracked" />
          <MiniKpi label="Churn rate" value="26.5%" note="overall" />
          <MiniKpi label="Retained" value="73.5%" note="active base" />
        </div>

        <div className="mt-2 grid grid-cols-[1fr_4.6rem] gap-2">
          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
                Churn trend
              </p>
              <span className="font-mono text-[5.5px] text-danger">-1.8%</span>
            </div>
            <div className="-mb-1 mt-1">
              <TrendLine type="churn" height={54} />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-card-2/40 p-2">
            <p className="text-center font-mono text-[6px] uppercase tracking-[0.08em] text-muted">
              Churn share
            </p>
            <div className="relative mx-auto mt-1.5 h-11 w-11">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="13"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke={accents.churn}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeDasharray="63.2 238.7"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-[8px] font-semibold">
                26.5%
              </span>
            </div>
            <p className="mt-1 text-center font-mono text-[5px] text-muted">of customers</p>
          </div>
        </div>

        <div className="mt-2 rounded-lg border border-line bg-card-2/40 p-2">
          <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-muted">
            Churn drivers
          </p>
          <div className="mt-1.5 space-y-1.5">
            {[
              { name: "Month-to-month", width: "88%" },
              { name: "Fiber optic", width: "66%" },
              { name: "Electronic check", width: "52%" },
            ].map((row) => (
              <div key={row.name} className="flex items-center gap-2">
                <span className="w-[4.5rem] text-[6px] text-muted">{row.name}</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-line-strong/40">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: row.width,
                      background: `linear-gradient(90deg, ${accents.churn}55, ${accents.churn})`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between border-t border-line px-3 py-1.5 font-mono text-[6px] text-muted">
        <span>7K+ customers analyzed</span>
        <span>26.5% churn</span>
      </div>
    </div>
  );
}

export function ProjectPreview({
  type,
  className = "",
}: {
  type: PreviewType;
  className?: string;
}) {
  const preview =
    type === "hr" ? <HrPreview /> : type === "sales" ? <SalesPreview /> : <ChurnPreview />;

  return (
    <div
      className={`project-preview flex h-full items-center justify-center p-5 sm:p-7 ${className}`}
      style={{ "--preview-accent": accents[type] } as CSSProperties}
      aria-hidden="true"
    >
      <div className="w-full max-w-[430px]">{preview}</div>
    </div>
  );
}
