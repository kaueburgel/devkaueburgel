import Image from "next/image";
import Link from "next/link";
import { highlights, profile } from "@/lib/profile";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20">
      <div className="glow-orb animate-pulse-glow -left-32 top-20 h-96 w-96 bg-primary/20" />
      <div className="glow-orb -right-20 bottom-20 h-80 w-80 bg-primary-glow/25" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary-light uppercase">
            <span className="h-2 w-2 rounded-full bg-primary-light animate-pulse" />
            Disponível para projetos de automação & IA
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
              {profile.title}
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{profile.name}</span>
            </h1>
            <p className="max-w-xl text-lg text-muted leading-relaxed">
              {profile.subtitle}
            </p>
          </div>

          <p className="max-w-2xl text-base text-slate-300 leading-relaxed">
            {profile.bio}
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface/60 px-4 py-3 text-sm text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-light" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#projetos"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-light hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
            >
              Ver projetos no GitHub
            </Link>
            <Link
              href="#contato"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:text-primary-light"
            >
              Entrar em contato
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-surface-elevated p-3 shadow-[0_0_60px_rgba(59,130,246,0.15)]">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-2xl border border-primary/30 bg-surface shadow-[0_0_40px_rgba(59,130,246,0.2)]">
              <Image
                src="/profile.png"
                alt={profile.name}
                fill
                priority
                sizes="340px"
                className="object-cover object-top"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 animate-float rounded-2xl border border-border glass px-4 py-3 shadow-xl">
              <p className="text-xs text-muted">Experiência</p>
              <p className="text-2xl font-bold text-primary-light">
                {profile.experienceYears}
              </p>
              <p className="text-xs text-slate-400">anos em tecnologia</p>
            </div>

            <div className="absolute -top-4 -right-4 animate-float rounded-2xl border border-border glass px-4 py-3 shadow-xl [animation-delay:1s]">
              <p className="text-xs text-muted">Atual</p>
              <p className="text-sm font-semibold text-foreground">
                {profile.company}
              </p>
              <p className="text-xs text-primary-light">{profile.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
