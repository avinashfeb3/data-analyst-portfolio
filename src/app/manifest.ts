import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Avinash Singh — Data Analyst Portfolio",
    short_name: "Avinash Singh",
    description:
      "Data Analyst skilled in Advanced Excel, SQL Server, Power BI and Python. Dashboards, analytics projects and business reporting.",
    start_url: "/",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#2dd4bf",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
