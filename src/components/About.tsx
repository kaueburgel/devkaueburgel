import Image from "next/image";
import { education, profile } from "@/lib/profile";

export function About() {
  return (
    <section id="sobre" className="relative py-24">
      <div className="glow-orb -left-40 top-1/2 h-72 w-72 bg-primary/10" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
            Sobre mim
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Da engenharia à hiperautomação
          </h2>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/20 via-transparent to-primary-glow/15 blur-2xl" />

            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-3xl border border-border bg-[#0a0a0a] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <Image
                src="/profile-full.png"
                alt={`${profile.name} — foto profissional`}
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-contain object-bottom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 rounded-full border border-primary/30 bg-background/70 px-3 py-1 text-xs font-medium tracking-wide text-primary-light uppercase backdrop-blur-sm">
                {profile.location}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6 rounded-2xl border border-border bg-surface p-8">
              <p className="text-slate-300 leading-relaxed">
                Atuo como{" "}
                <strong className="text-foreground">
                  Assessor de Desenvolvimento de Sistemas
                </strong>{" "}
                no{" "}
                <strong className="text-primary-light">Sicredi Sul SC</strong>,
                liderando automações de ponta a ponta — desde o levantamento de
                requisitos até a entrega em produção com versionamento no GitHub,
                integrações via API e governança de processos BPMN.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Minha trajetória combina suporte técnico em ambientes críticos,
                gestão de TI e desenvolvimento de software, o que me dá visão
                completa do negócio e da operação. Hoje foco em unir RPA, dados e
                inteligência artificial para criar soluções que escalam.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                  SCRUM & Agile
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                  Clean Code
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                  GitHub & CI/CD
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {education.map((item) => (
                <article
                  key={item.school}
                  className="rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm text-primary-light">
                        {item.school}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary-light">
                      {item.period}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
