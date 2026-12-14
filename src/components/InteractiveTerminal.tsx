"use client";

import React, { useRef, useState } from "react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { TerminalIcon } from "./Icons";

interface LogEntry {
  id: number;
  text: string;
  tone?: "default" | "accent" | "success" | "muted" | "error";
}

const INITIAL_LOGS: LogEntry[] = [
  { id: 1, text: "Abhishek AI & Data Science CLI v3.0 — Next.js + TypeScript", tone: "accent" },
  { id: 2, text: "Type 'help' or click a quick command below to inspect repos & skills.", tone: "muted" },
];

const QUICK_COMMANDS = ["help", "about", "skills", "projects", "links", "clear"];

export default function InteractiveTerminal() {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  const appendLogs = (entries: Omit<LogEntry, "id">[]) => {
    setLogs((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
    setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setLogs([]);
      return;
    }

    const output: Omit<LogEntry, "id">[] = [
      { text: `recruiter@portfolio:~$ ${cmd}`, tone: "accent" },
    ];

    switch (cmd) {
      case "help":
        output.push(
          { text: "Available commands:", tone: "success" },
          { text: "  about     - Education, CGPA, and target AI/Data roles" },
          { text: "  skills    - Python, SQL, RAG, LangGraph, ML, Next.js" },
          { text: "  projects  - List GitHub repos & live Vercel deployments" },
          { text: "  links     - GitHub, Email, Phone, and Resume" },
          { text: "  clear     - Clear terminal output" }
        );
        break;
      case "about":
        output.push(
          { text: `${PROFILE.name} — B.Tech CSE (AI & Data Science)`, tone: "success" },
          { text: "Institution: Vishnu Institute of Technology (2024–2028) | CGPA: 7.78/10" },
          { text: "Target Roles: Data Analytics, Data Science, AI / ML Engineering" }
        );
        break;
      case "skills":
        output.push(
          { text: "Data Analytics (Core): SQL, Data Cleaning & EDA, Spreadsheets, Visualization, R", tone: "success" },
          { text: "Programming & UI: Python, HTML/CSS, Tailwind CSS, Responsive Design" },
          { text: "Workflow: AI-Assisted Rapid Prototyping, Git/GitHub, Vercel Deployment" }
        );
        break;
      case "projects":
        output.push({ text: `Loaded ${PROJECTS.length} repositories from github.com/Abhi051006:`, tone: "success" });
        PROJECTS.forEach((p, idx) => {
          output.push({
            text: `  ${idx + 1}. ${p.title} -> ${p.githubUrl}${p.liveUrl ? ` (Live: ${p.liveUrl})` : ""}`,
          });
        });
        break;
      case "links":
        output.push(
          { text: `GitHub: ${PROFILE.github}`, tone: "success" },
          { text: `Email:  ${PROFILE.email}` },
          { text: `Phone:  ${PROFILE.phone}` },
          { text: `Live RAG Demo: https://rag-model-liard.vercel.app` }
        );
        break;
      default:
        output.push({ text: `Command not found: '${cmd}'. Try 'help'.`, tone: "error" });
    }

    appendLogs(output);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <section id="terminal" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Interactive Console
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Developer &amp; Recruiter CLI
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#070b14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0c1220] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/90" />
            <span className="h-3 w-3 rounded-full bg-amber-400/90" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/90" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <TerminalIcon className="h-3.5 w-3.5 text-sky-400" />
            abhishek@ai-ds-portfolio: ~
          </div>
          <div className="w-10" />
        </div>

        <div ref={containerRef} className="h-72 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
          <div className="space-y-1.5">
            {logs.map((entry) => {
              const colorClass =
                entry.tone === "accent"
                  ? "text-sky-400 font-semibold"
                  : entry.tone === "success"
                  ? "text-emerald-400"
                  : entry.tone === "error"
                  ? "text-rose-400"
                  : entry.tone === "muted"
                  ? "text-slate-400"
                  : "text-slate-200";

              return (
                <div key={entry.id} className={`whitespace-pre-wrap break-words ${colorClass}`}>
                  {entry.text}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
            <span className="shrink-0 text-emerald-400">recruiter@portfolio:~$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type a command (e.g. projects)..."
              aria-label="Terminal command input"
              className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </section>
  );
}
