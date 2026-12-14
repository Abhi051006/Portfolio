import React from "react";
import { CREDENTIALS, EDUCATION, EXPERIENCE } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <>
      {/* Experience & Credentials */}
      <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Track Record
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Experience, Leadership &amp; Certifications
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Leadership & Experience */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
              Experience &amp; Positions of Responsibility
            </h3>
            <div className="space-y-4">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.role}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-slate-900 dark:text-white">{item.role}</h4>
                    <span className="rounded-md bg-sky-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credentials & Accomplishments */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
              Data, AI Certifications &amp; Hackathons
            </h3>
            <div className="space-y-3.5">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="rounded-2xl border border-slate-200 bg-white p-4.5 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {cred.title}
                    </h4>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        cred.status.includes("In Progress")
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {cred.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {cred.issuer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="border-t border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/60 dark:bg-[#080d1a]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Academic Background
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Education
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {edu.period}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.details}
                  </p>
                </div>
                <div className="mt-5 inline-flex w-fit rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {edu.grade}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
