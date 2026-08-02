"use client";

import { stacks } from "@/lib/profile";
import { useLanguage } from "@/components/LanguageProvider";

export function Stacks() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const categories = isEnglish
    ? ["Software & Backend", "AI & Intelligent Automation", "Integration & Data", "Architecture & Business"]
    : stacks.map((stack) => stack.category);
  return (
    <section id="stacks" className="relative py-24">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
            {isEnglish ? "Technologies" : "Tecnologias"}
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {isEnglish ? "Skills for enterprise solutions" : "Competências para soluções corporativas"}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            {isEnglish ? "Skills organized around development, AI, system integration and business-oriented architecture." : "Conhecimentos organizados entre desenvolvimento, IA, integração de sistemas e arquitetura orientada ao negócio."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {stacks.map((group, index) => (
            <article
              key={group.category}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.08)]"
            >
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <span className="h-2 w-2 rounded-full bg-primary-light transition-transform group-hover:scale-125" />
                {categories[index]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border/80 bg-surface-elevated px-3 py-1.5 text-sm text-slate-300 transition-colors group-hover:border-primary/20 group-hover:text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
