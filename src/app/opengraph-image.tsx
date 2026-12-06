import { ImageResponse } from "next/og";

export const alt =
  "Avinash Singh — Data Analyst. I turn raw data into clear decisions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(circle at 82% 18%, rgba(45,212,191,0.2), transparent 42%), radial-gradient(circle at 12% 90%, rgba(167,139,250,0.16), transparent 40%), #050810",
          color: "#e8eef9",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                border: "1px solid rgba(45,212,191,0.3)",
                background: "rgba(45,212,191,0.1)",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 4,
                paddingBottom: 12,
              }}
            >
              {[14, 26, 19, 34].map((height, index) => (
                <div
                  key={index}
                  style={{
                    width: 5,
                    height,
                    borderRadius: 2,
                    background: index === 3 ? "#a78bfa" : index === 2 ? "#38bdf8" : "#2dd4bf",
                  }}
                />
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 20, fontWeight: 600 }}>Avinash Singh</span>
              <span
                style={{
                  fontSize: 12,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  color: "#8d9bb2",
                }}
              >
                Data Analyst
              </span>
            </div>
          </div>
          <span
            style={{
              border: "1px solid rgba(45,212,191,0.3)",
              background: "rgba(45,212,191,0.08)",
              color: "#2dd4bf",
              borderRadius: 999,
              padding: "8px 16px",
              fontSize: 12,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Portfolio / 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 850 }}>
          <span
            style={{
              color: "#2dd4bf",
              fontSize: 14,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Power BI · SQL · Python · Excel
          </span>
          <span
            style={{
              marginTop: 20,
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            I turn raw data into
          </span>
          <span
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              color: "#2dd4bf",
            }}
          >
            clear decisions.
          </span>
          <span style={{ marginTop: 22, fontSize: 22, color: "#8d9bb2" }}>
            Dashboards · Churn analysis · Business reporting
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148,163,184,0.18)",
            paddingTop: 26,
            fontSize: 18,
            color: "#8d9bb2",
          }}
        >
          <span>avinashfeb03@gmail.com</span>
          <span style={{ color: "#2dd4bf" }}>github.com/avinashfeb3</span>
        </div>
      </div>
    ),
    size,
  );
}
