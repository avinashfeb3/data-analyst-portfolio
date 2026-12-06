import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
          404 · Page not found
        </p>
        <h1 className="mt-4 max-w-lg font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          This page didn&apos;t make it into the dataset.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
          The link may have moved. Head back to the portfolio to explore the dashboards and
          experience.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
