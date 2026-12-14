"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Github, X } from "lucide-react";
import { Reveal } from "./Reveal";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "DSA & Algorithms",
  "Web",
  "Data & Python",
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? "border-ink bg-ink text-canvas"
                  : "border-border bg-surface text-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Visual Editorial Project Grid */}
      <Reveal>
        <div
          key={activeCategory}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            style={{ animationDelay: `${idx * 75}ms` }}
            className="animate-fade-up group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl"
          >
            {/* Visual Banner */}
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`Open case study for ${project.title}`}
              className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-[#161614] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Image
                src={project.image}
                alt={`${project.title} visual preview`}
                width={800}
                height={450}
                unoptimized
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 opacity-80 transition-opacity duration-300 group-hover:opacity-65"
              />
              <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[11px] text-[#E07A5F] backdrop-blur-md">
                  {project.index}
                </span>
                <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[11px] text-[#F2F0EA] backdrop-blur-md">
                  {project.category}
                </span>
              </div>
              <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[11px] text-[#FAF9F6] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                Inspect Case Study →
              </span>
            </button>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl tracking-tight text-ink transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-subtle">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs text-muted">
                  {project.role}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <p className="mt-3 text-xs font-medium text-ink">
                  <span className="mr-2 font-mono uppercase tracking-wider text-accent">
                    Impact
                  </span>
                  {project.impact}
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Case Study
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Code
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ))}
        </div>
      </Reveal>

      {/* Case Study Drawer / Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-modal-rise relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-canvas shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-border bg-[#161614]">
              <Image
                src={selectedProject.image}
                alt={`${selectedProject.title} header illustration`}
                width={800}
                height={450}
                unoptimized
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#FAF9F6] backdrop-blur-md transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="border-b border-border pb-5">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Case Study {selectedProject.index} · {selectedProject.year}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1 font-serif text-3xl text-ink"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {selectedProject.role} · {selectedProject.category}
                </p>
              </div>

              <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    The Challenge
                  </h4>
                  <p className="mt-2">{selectedProject.caseStudy.challenge}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    Architecture
                  </h4>
                  <p className="mt-2">{selectedProject.caseStudy.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    Key Engineering Decisions
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selectedProject.caseStudy.decisions.map((decision) => (
                      <li key={decision} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-border bg-surface p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                    Outcome
                  </h4>
                  <p className="mt-1.5 text-ink">
                    {selectedProject.caseStudy.outcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}