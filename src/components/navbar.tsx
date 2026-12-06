"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";

const sections = ["home", ...navItems.map((item) => item.href.slice(1))];

export function Navbar() {
  const [open, setOpen] = useState(false);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    window.setTimeout(() => {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.history.replaceState(null, "", href);
    }, 0);
  }
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);

      const offset = window.scrollY + 150;
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled || open
            ? "border-line bg-[var(--nav-bg)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div
          className="absolute left-0 top-0 h-[2px] w-full origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[74px]">
          <Link
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Avinash Singh — back to top"
            onClick={(event) => navigate(event, "#home")}
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-line bg-card-2">
              <span className="absolute inset-0 bg-linear-to-br from-accent/20 to-accent-2/5" />
              <span className="relative flex h-4 items-end gap-[2px]" aria-hidden="true">
                <span className="h-1.5 w-[3px] rounded-sm bg-accent/70" />
                <span className="h-3 w-[3px] rounded-sm bg-accent" />
                <span className="h-2 w-[3px] rounded-sm bg-accent-2" />
                <span className="h-4 w-[3px] rounded-sm bg-accent-3" />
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
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={active === item.href.slice(1)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.resume}
              download="Avinash-Singh-Resume.pdf"
              className="btn btn-ghost hidden h-10 px-4 text-xs sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <Link
              href="#contact"
              className="btn btn-primary hidden h-10 px-4 text-xs md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              className="icon-btn lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-line px-5 pb-8 pt-6 transition-all duration-300 md:top-[74px] lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-medium tracking-tight transition-colors hover:text-accent"
              onClick={(event) => navigate(event, item.href)}
              tabIndex={open ? 0 : -1}
            >
              <span>{item.label}</span>
              <span className="font-mono text-[10px] text-muted">0{index + 1}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-8">
          <div className="flex flex-col gap-2 font-mono text-[11px] text-muted">
            <a href={`mailto:${profile.email}`} className="hover:text-accent" tabIndex={open ? 0 : -1}>
              {profile.email}
            </a>
            <a href={`tel:${profile.phoneHref}`} className="hover:text-accent" tabIndex={open ? 0 : -1}>
              {profile.phone}
            </a>
          </div>
          <a
            href={profile.resume}
            download="Avinash-Singh-Resume.pdf"
            className="btn btn-primary w-full"
            tabIndex={open ? 0 : -1}
          >
            <Download className="h-4 w-4" />
            Download résumé
          </a>
        </div>
      </div>
    </>
  );
}
