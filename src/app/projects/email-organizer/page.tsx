"use client";

import { FormEvent, useState } from "react";

type EmailAnalysis = {
  category: string;
  priority: string;
  summary: string;
  suggestedAction: string;
};

export default function EmailOrganizerPage() {
  const [emailText, setEmailText] = useState("");
  const [analysis, setAnalysis] = useState<EmailAnalysis | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!emailText.trim()) {
      return;
    }

    setIsLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch("/api/email-organizer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ emailText }),
      });

      const data = (await response.json()) as EmailAnalysis & {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to organize this email.");
      }

      setAnalysis(data);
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

  const priorityClass =
    analysis?.priority === "High"
      ? "bg-red-400/10 text-red-200"
      : analysis?.priority === "Medium"
        ? "bg-amber-400/10 text-amber-200"
        : "bg-emerald-400/10 text-emerald-200";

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
            Email Organizer AI
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Turn an unstructured inbox into clear priorities, categories, and
            next actions.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
        >
          <label className="block">
            <span className="text-sm font-semibold text-white">
              Paste an email to organize
            </span>
            <span className="mt-1 block text-sm text-zinc-500">
              Use non-sensitive sample content for this demo.
            </span>

            <textarea
              value={emailText}
              onChange={(event) => setEmailText(event.target.value)}
              disabled={isLoading}
              placeholder="From: Jordan Lee&#10;Subject: Interview availability for next week&#10;&#10;Hi Rameses, I would like to schedule an interview..."
              className="mt-5 min-h-52 w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-cyan-400/50 disabled:cursor-not-allowed"
            />
          </label>

          <button
            type="submit"
            disabled={!emailText.trim() || isLoading}
            className="mt-5 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLoading ? "Organizing email..." : "Organize email"}
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        {analysis && (
          <section
            aria-live="polite"
            className="mt-12 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-medium text-cyan-300">AI analysis</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Your organized email
                </h2>
              </div>

              <div className="flex gap-2">
                <span className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200">
                  {analysis.category}
                </span>
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${priorityClass}`}
                >
                  {analysis.priority} priority
                </span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-5">
                <p className="text-sm font-medium text-zinc-500">Summary</p>
                <p className="mt-3 leading-7 text-zinc-200">
                  {analysis.summary}
                </p>
              </article>

              <article className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-5">
                <p className="text-sm font-medium text-zinc-500">
                  Suggested next action
                </p>
                <p className="mt-3 leading-7 text-zinc-200">
                  {analysis.suggestedAction}
                </p>
              </article>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}