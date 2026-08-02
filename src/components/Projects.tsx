"use client";

import Link from "next/link";
import { getLanguageColor, type GitHubRepo } from "@/lib/github";
import { profile } from "@/lib/profile";
import { useLanguage } from "@/components/LanguageProvider";

function formatDate(dateString: string, language: "pt" | "en") {
  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "pt-BR", {
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

export function Projects({ repos }: { repos: GitHubRepo[] }) {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section id="projetos" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
              {isEnglish ? "Portfolio" : "Portfólio"}
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {isEnglish ? "Selected projects" : "Projetos selecionados"}
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              {isEnglish ? "React, TypeScript, Python and applied AI — with source code and technical context on GitHub." : "React, TypeScript, Python e IA aplicada — com código e contexto técnico no GitHub."}
            </p>
          </div>
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-sm font-medium text-primary-light transition-all hover:bg-primary/10"
          >
            <GitHubIcon />
            @{profile.github.split("/").pop()}
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <article
              key={repo.id}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_40px_rgba(59,130,246,0.12)]"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="font-mono text-base font-semibold text-primary-light group-hover:text-foreground">
                  {repo.name}
                </h3>
                {repo.language && (
                  <span
                    className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: `${getLanguageColor(repo.language)}20`,
                      color: getLanguageColor(repo.language),
                    }}
                  >
                    {repo.language}
                  </span>
                )}
              </div>

              <p className="mb-6 flex-1 text-sm text-slate-400 leading-relaxed">
                {repo.description ?? (isEnglish ? "Project in development." : "Projeto em desenvolvimento.")}
              </p>

              {repo.topics.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {repo.topics.slice(0, 4).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md bg-surface-elevated px-2 py-0.5 text-xs text-muted"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-border/80 pt-4 text-xs text-muted">
                <div className="flex items-center gap-4">
                  <span>★ {repo.stargazers_count}</span>
                  <span>⑂ {repo.forks_count}</span>
                </div>
                <span>{isEnglish ? "Updated" : "Atualizado"} {formatDate(repo.updated_at, language)}</span>
              </div>

              <Link
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${isEnglish ? "View repository" : "Ver repositório"}: ${repo.name}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-light transition-colors hover:text-foreground"
              >
                {isEnglish ? "View repository" : "Ver repositório"}
                <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.255-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.87 1.23 1.905 1.23 3.255 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
