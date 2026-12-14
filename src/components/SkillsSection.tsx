import React from "react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { BrainIcon, ChartIcon, CodeIcon, LayersIcon, ServerIcon, ShieldIcon } from "./Icons";

function renderGroupIcon(icon: SkillGroup["icon"]) {
  switch (icon) {
    case "brain":
      return <BrainIcon className="h-5 w-5" />;
    case "chart":
      return <ChartIcon className="h-5 w-5" />;
    case "server":
      return <ServerIcon className="h-5 w-5" />;
    case "code":
      return <CodeIcon className="h-5 w-5" />;
    case "shield":
      return <ShieldIcon className="h-5 w-5" />;
    case "layers":
      return <LayersIcon className="h-5 w-5" />;
  }
}

export default function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Technical Stack
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Skills &amp; Capabilities
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
          Hands-on foundations in Data Analytics, Python, SQL, and frontend UI design—paired with AI-assisted rapid prototyping to ship end-to-end MVPs.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                {renderGroupIcon(group.icon)}
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${
                    skill.level === "Core"
                      ? "border border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300"
                      : "border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300"
                  }`}
                >
                  {skill.name}
                  {skill.level === "Core" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-500" title="Core skill" />
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
