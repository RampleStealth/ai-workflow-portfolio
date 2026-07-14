"use client";

import { FormEvent, useState } from "react";

export default function ResumeTailorPage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!resume.trim() || !jobDescription.trim()) {
      return;
    }

    setIsLoading(true);
    setError("");
    setSuggestions([]);

    try {
      const response = await fetch("/api/resume-tailor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume, jobDescription }),
      });

      const data = (await response.json()) as {
        suggestions?: string[];
        error?: string;
      };

      if (!response.ok || !data.suggestions) {
        throw new Error(data.error ?? "Unable to generate suggestions.");
      }

      setSuggestions(data.suggestions);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <a
          href="/"
          className="text-sm font-medium text-zinc-400 transition hover:text-white"
        >
          ← Back to portfolio
        </a>

        <header className="mt-16 max-w-3xl">
          <p className="text-sm font-medium text-cyan-300">AI workflow demo</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Resume Tailor AI
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Compare a resume with a job description and receive focused,
            role-specific improvement suggestions.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-12 grid gap-6 lg:grid-cols-2">
          <label className="flex min-h-[360px] flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <span className="text-sm font-semibold text-white">Your resume</span>
            <span className="mt-1 text-sm text-zinc-500">
              Paste the text from your current resume.
            </span>

            <textarea
              value={resume}
              onChange={(event) => setResume(event.target.value)}
              placeholder="Paste your resume here..."
              disabled={isLoading}
              className="mt-5 min-h-[230px] flex-1 resize-none bg-transparent text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 disabled:cursor-not-allowed"
            />
          </label>

          <label className="flex min-h-[360px] flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <span className="text-sm font-semibold text-white">
              Job description
            </span>
            <span className="mt-1 text-sm text-zinc-500">
              Paste the role you want to apply for.
            </span>

            <textarea
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the job description here..."
              disabled={isLoading}
              className="mt-5 min-h-[230px] flex-1 resize-none bg-transparent text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 disabled:cursor-not-allowed"
            />
          </label>

          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={!resume.trim() || !jobDescription.trim() || isLoading}
              className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLoading
                ? "Generating suggestions..."
                : "Generate tailored suggestions"}
            </button>
          </div>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        {suggestions.length > 0 && (
          <section
            aria-live="polite"
            className="mt-12 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-6 sm:p-8"
          >
            <p className="text-sm font-medium text-cyan-300">AI suggestions</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Tailor your resume for this role
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-zinc-400">
              Review each suggestion carefully and only include claims that are
              accurate to your experience.
            </p>

            <ol className="mt-6 space-y-3">
              {suggestions.map((suggestion, index) => (
                <li
                  key={`${index}-${suggestion}`}
                  className="flex gap-4 rounded-lg border border-zinc-800 bg-zinc-950/40 p-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-semibold text-cyan-200">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-zinc-300">{suggestion}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}