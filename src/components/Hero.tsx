"use client";

import React, { useEffect, useState } from "react";
import { HIGHLIGHTS, PROFILE } from "@/data/portfolio";
import { ArrowRightIcon, DownloadIcon, GithubIcon, SparklesIcon } from "./Icons";
import ParticleCanvas from "./ParticleCanvas";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.typingRoles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 35);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % PROFILE.typingRoles.length);
      }, 250);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const typedText = PROFILE.typingRoles[roleIndex].slice(0, charIndex);

  return (
    <section id="hero" className="relative overflow-hidden border-b border-slate-200/70 bg-grid-pattern pt-20 dark:border-slate-800/60">
      <ParticleCanvas />
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-700 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                {PROFILE.shortName}
              </span>
            </h1>

            <div className="mt-4 flex h-8 items-center font-mono text-base font-medium text-slate-700 dark:text-slate-300 sm:text-lg">
              <span className="mr-2 text-sky-500">&gt;</span>
              <span>{typedText}</span>
              <span className="ml-0.5 inline-block h-5 w-0.5 bg-sky-500 animate-cursor" />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:brightness-110"
              >
                Explore Projects
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
              >
                <DownloadIcon className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-slate-500"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right column: AI & Data Pipeline Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  <SparklesIcon className="h-4 w-4" />
                  AI &amp; Data Engineering Profile
                </div>
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  placement_ready
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#080d1a]">
                  <div className="text-slate-500 dark:text-slate-400"># Active Focus</div>
                  <div className="mt-1 text-slate-800 dark:text-slate-200">
                    target_roles = [<span className="text-emerald-600 dark:text-emerald-400">&quot;Data Analytics&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;Data Science&quot;</span>,{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">&quot;AI Engineer&quot;</span>]
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#080d1a]">
                  <div className="text-slate-500 dark:text-slate-400"># Core Hands-On Stack</div>
                  <div className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>analytics</span>
                      <span className="text-sky-600 dark:text-sky-400">SQL · EDA · Spreadsheets · R</span>
                    </div>
                    <div className="flex justify-between">
                      <span>programming</span>
                      <span className="text-indigo-600 dark:text-indigo-400">Python · HTML/CSS · UI Design</span>
                    </div>
                    <div className="flex justify-between">
                      <span>workflow</span>
                      <span className="text-emerald-600 dark:text-emerald-400">AI-Assisted Prototyping</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="text-lg font-bold text-slate-900 dark:text-white">{item.value}</div>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{item.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
