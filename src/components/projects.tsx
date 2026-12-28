"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { profile, projects, type Project } from "@/lib/data";
import { ProjectPreview } from "@/components/project-preview";
import { GithubIcon } from "@/components/github-icon";

const toolTabs = ["All", "Power BI", "Python", "Excel"] as const;
type ToolTab = (typeof toolTabs)[number];

function matchesTool(project: Project, tab: ToolTab) {
  if (tab === "All") return true;
  const needle = tab.toLowerCase();
  return project.stack.some((tech) => tech.toLowerCase().includes(needle));
}

function ProjectBody({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <div className={`flex flex-1 flex-col ${featured ? "p-6 lg:p-8" : "p-6"}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
          {project.category}
        </span>
        {featured && (
          <span className="rounded-full border border-line bg-card-2 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
            Featured
          </span>
        )}
        {project.metric && (
          <span className="ml-auto flex items-baseline gap-1.5">
            <span className="font-display text-lg font-semibold text-foreground">
              {project.metric.value}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
              {project.metric.label}
            </span>
          </span>
        )}
      </div>

      <h3
        className={`mt-3 font-display font-semibold tracking-tight ${
          featured ? "text-2xl sm:text-3xl" : "text-xl"
        }`}
      >
        {project.title}
      </h3>
      <p
        className={`mt-2 font-medium text-foreground/85 ${
          featured ? "text-sm sm:text-base" : "text-sm"
        }`}
      >
        {project.tagline}
      </p>
      <p className="mt-3 text-xs leading-6 text-muted sm:text-[0.82rem]">
        {project.description}
      </p>

      <ul className="mt-5 space-y-2.5">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2.5 text-xs leading-5 text-muted">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-accent" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 py-1 text-sm font-semibold text-foreground transition-colors hover:text-accent"
        >
          View repository
          <ExternalLink className="link-arrow h-3.5 w-3.5" />
        </a>
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted/70">
          Power BI build
        </span>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<ToolTab>("All");
  const filteredProjects = projects.filter((project) => matchesTool(project, activeTab));
  const [featured, ...rest] = filteredProjects;

  return (
    <section id="projects" className="section relative border-y border-line bg-card/20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title max-w-[38rem]">
              Dashboards that turn data into <span className="text-gradient">direction.</span>
            </h2>
            <p className="section-copy">
              Three end-to-end analytics projects spanning people, sales and customer
              intelligence — each built to make the next decision clearer.
            </p>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost self-start lg:self-auto"
            data-reveal
          >
            <GithubIcon className="h-4 w-4" />
            More on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by tool"
          data-reveal
        >
          {toolTabs.map((tab) => {
            const count = projects.filter((project) => matchesTool(project, tab)).length;
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-line bg-card/60 text-muted hover:border-accent/30 hover:text-foreground"
                }`}
              >
                {tab}
                <span className="text-[9px] opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        {featured ? (
          <>
            <article
              className="project-card card card-hover mt-6 grid overflow-hidden lg:grid-cols-[1.08fr_0.92fr]"
              data-reveal
            >
              <div className="min-w-0">
                <ProjectPreview
                  type={featured.preview}
                  className="border-b lg:border-b-0 lg:border-r"
                />
              </div>
              <ProjectBody project={featured} featured />
            </article>

            {rest.length > 0 && (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {rest.map((project, index) => {
                  const wide = rest.length % 2 === 1 && index === rest.length - 1;
                  return (
                    <article
                      key={project.slug}
                      className={`project-card card card-hover overflow-hidden ${
                        wide ? "md:col-span-2 md:grid md:grid-cols-[1.08fr_0.92fr]" : "flex flex-col"
                      }`}
                      data-reveal
                    >
                      <ProjectPreview
                        type={project.preview}
                        className={`border-b ${wide ? "md:border-b-0 md:border-r" : ""}`}
                      />
                      <ProjectBody project={project} />
                    </article>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div
            className="mt-6 rounded-2xl border border-line bg-card/40 px-6 py-12 text-center"
            data-reveal
          >
            <p className="font-display text-lg font-semibold text-foreground">
              No {activeTab} projects yet.
            </p>
            <p className="mt-2 text-sm text-muted">
              New work will appear here as soon as it is added.
            </p>
          </div>
        )}

        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">
          Dashboard previews are illustrative · project links open GitHub
        </p>
      </div>
    </section>
  );
}
