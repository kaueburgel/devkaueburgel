"use client";

import { useLanguage } from "@/components/LanguageProvider";

const impacts = {
  en: [
    { value: "+R$ 1m/year", label: "in operational efficiency", description: "Contribution to enterprise solutions at Sicredi that generated recurring efficiency gains." },
    { value: "~100", label: "employees supported", description: "AI-based solution for reading documents and automatically applying business rules." },
  ],
  pt: [
  {
    value: "+R$ 1 mi/ano",
    label: "em eficiência operacional",
    description:
      "Contribuição para soluções corporativas na Sicredi que geraram ganhos recorrentes de eficiência.",
  },
  {
    value: "~100",
    label: "colaboradores atendidos",
    description:
      "Solução baseada em IA para leitura de documentos e aplicação automática de regras de negócio.",
  },
  ],
} as const;

export function Impact() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  return (
    <section id="impacto" className="relative py-24">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
            {isEnglish ? "Impact" : "Impacto"}
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {isEnglish ? "Engineering focused on business outcomes" : "Engenharia orientada a resultado de negócio"}
          </h2>
          <p className="mt-4 text-muted">
            {isEnglish ? "Solutions designed to integrate systems, reduce manual work and make business rules more reliable in operations." : "Soluções desenhadas para integrar sistemas, reduzir trabalho manual e tornar regras de negócio mais confiáveis na operação."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {impacts[language].map((impact) => (
            <article
              key={impact.value}
              className="rounded-2xl border border-primary/20 bg-surface p-8 shadow-[0_12px_40px_rgba(0,0,0,0.16)]"
            >
              <p className="text-4xl font-bold tracking-tight text-primary-light sm:text-5xl">
                {impact.value}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{impact.label}</h3>
              <p className="mt-4 leading-relaxed text-slate-300">
                {impact.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
