import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";
import { GsapEffects } from "@/components/gsap-effects";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Avinash Singh — Data Analyst Portfolio",
  description:
    "Data Analyst skilled in Advanced Excel, SQL Server, Power BI and Python. Explore dashboards and analytics projects by Avinash Singh.",
  keywords: [
    "Avinash Singh",
    "Data Analyst",
    "Power BI",
    "SQL",
    "Excel",
    "Python",
    "Dashboard",
    "Business Intelligence",
    "Portfolio",
  ],
  authors: [{ name: "Avinash Singh" }],
  creator: "Avinash Singh",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Avinash Singh — Data Analyst Portfolio",
    description:
      "I turn raw data into clear decisions. Power BI dashboards, SQL analysis and business reporting.",
    type: "website",
    locale: "en_IN",
    siteName: "Avinash Singh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avinash Singh — Data Analyst Portfolio",
    description:
      "I turn raw data into clear decisions. Power BI dashboards, SQL analysis and business reporting.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050810" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className="bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to content
        </a>
        {children}
        <GsapEffects />
      </body>
    </html>
  );
}
