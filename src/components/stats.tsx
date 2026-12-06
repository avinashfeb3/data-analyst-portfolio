const tools = [
  "Power BI",
  "SQL Server",
  "Advanced Excel",
  "Python",
  "Power Query",
  "DAX",
  "MySQL",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "VBA Automation",
  "Git & GitHub",
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
      aria-hidden={hidden || undefined}
    >
      {tools.map((tool) => (
        <span
          key={tool}
          className="flex items-center gap-3 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]"
        >
          <span className="h-1 w-1 rounded-full bg-accent/60" />
          {tool}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <div className="relative border-y border-line bg-card/25">
      <div className="marquee-mask overflow-hidden py-4">
        <div className="marquee-track">
          <MarqueeRow />
          <MarqueeRow hidden />
        </div>
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative" aria-label="Key numbers">
      <div className="container-x py-10 md:py-14">
        <div
          className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-card/50 backdrop-blur-sm md:grid-cols-4"
          data-reveal-group
        >
          {[
            { value: "7,000", suffix: "+", label: "Customers analyzed", note: "churn project" },
            { value: "26.5", suffix: "%", label: "Churn rate uncovered", note: "customer analysis", decimals: 1 },
            { value: "3", suffix: "", label: "Analytics dashboards", note: "Power BI builds" },
            { value: "3", suffix: "+", label: "Years in operations", note: "data-driven delivery" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`border-line p-5 sm:p-6 md:p-7 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index > 1 ? "border-t md:border-t-0" : ""} ${
                index > 0 ? "md:border-l" : ""
              }`}
            >
              <div className="flex items-baseline gap-0.5">
                <span
                  className="stat-value text-foreground"
                  data-counter={stat.value.replace(/,/g, "")}
                  data-suffix={stat.suffix}
                  data-decimals={stat.decimals ?? 0}
                >
                  {stat.value}
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-medium text-foreground">{stat.label}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
