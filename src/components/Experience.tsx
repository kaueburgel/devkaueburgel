"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Experience() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  return (
    <section id="experiencia" className="relative py-24">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
            {isEnglish ? "Experience" : "Experiência"}
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {isEnglish ? "Software, integration and applied automation" : "Software, integração e automação aplicada"}
          </h2>
        </div>

        <article className="rounded-2xl border border-border bg-surface p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-border pb-6 sm:flex-row sm:items-start">
            <div>
              <h3 className="text-xl font-semibold">Sicredi Sul SC</h3>
              <p className="mt-1 text-primary-light">
                {isEnglish ? "Systems Development Advisor" : "Assessor de Desenvolvimento de Sistemas"}
              </p>
            </div>
            <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs text-primary-light">
              {isEnglish ? "Enterprise solutions" : "Soluções corporativas"}
            </span>
          </div>
          <ul className="mt-6 grid gap-4 text-slate-300 sm:grid-cols-2">
            {(isEnglish ? ["Architecture and development of Python solutions for enterprise processes.", "System integration through REST APIs and SQL data work.", "Collaboration with business teams on requirements gathering and process mapping.", "Application of AI, OCR and intelligent automation to business rules and operational flows."] : ["Arquitetura e desenvolvimento de soluções com Python para processos corporativos.", "Integração de sistemas por APIs REST e trabalho com dados em SQL.", "Colaboração com áreas de negócio no levantamento de requisitos e mapeamento de processos.", "Aplicação de IA, OCR e automação inteligente para regras e fluxos operacionais."]).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
