"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { CheckCircleIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export default function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <>
      <section
        id="contact"
        className="border-t border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/60 dark:bg-[#080d1a]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Let&apos;s Connect
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
              Open to internships, full-time Data Analytics, Data Science, and AI Engineering opportunities.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{PROFILE.email}</div>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">GitHub</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">github.com/Abhi051006</div>
                </div>
              </a>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone &amp; Location</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{PROFILE.phone}</div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{PROFILE.location}</div>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-500"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download Resume PDF
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80 lg:col-span-7"
            >
              {sent && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircleIcon className="h-4 w-4 shrink-0" />
                  Opening your email client to send the message to {PROFILE.email}.
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#070b14] dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#070b14] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Science / AI Role Opportunity"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#070b14] dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview schedule, or project questions..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#070b14] dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition hover:brightness-110"
              >
                <MailIcon className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800/80 dark:bg-[#060913]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; 2026 {PROFILE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-sky-400"
            >
              <MailIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
