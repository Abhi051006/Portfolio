"use client";

import React, { useEffect, useState } from "react";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { CheckCircleIcon, CloseIcon, ExternalLinkIcon, GithubIcon } from "./Icons";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Data & Systems",
  "Full-Stack & Security",
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/60 dark:bg-[#080d1a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Verified GitHub Projects
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured Engineering &amp; AI Work
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Real repositories from{" "}
              <a
                href="https://github.com/Abhi051006"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-600 underline-offset-2 hover:underline dark:text-sky-400"
              >
                github.com/Abhi051006
              </a>{" "}
              with architecture details, source code, and live deployments.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-sky-600 text-white shadow-sm shadow-sky-500/20"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    {project.category}
                  </span>
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live Deployed
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-600 dark:text-sky-400">
                  {project.tagline}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {project.metrics && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-500"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                      Live Site
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                >
                  Architecture &amp; Details →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0d1322] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <span className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
              {selectedProject.category}
            </span>

            <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-400">
              {selectedProject.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.description}
            </p>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Key Technical Implementations
            </h4>
            <ul className="mt-3 space-y-2.5">
              {selectedProject.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <GithubIcon className="h-4 w-4" />
                View Source on GitHub
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  <ExternalLinkIcon className="h-4 w-4" />
                  Open Deployed Site
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
