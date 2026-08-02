"use client";

import Image from "next/image";
import Link from "next/link";
import { highlights, profile } from "@/lib/profile";
import { useLanguage } from "@/components/LanguageProvider";

export function Hero() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20">
      <div className="glow-orb animate-pulse-glow -left-32 top-20 h-96 w-96 bg-primary/20" />
      <div className="glow-orb -right-20 bottom-20 h-80 w-80 bg-primary-glow/25" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="order-2 space-y-8 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary-light uppercase">
            <span className="h-2 w-2 rounded-full bg-primary-light animate-pulse" />
            {isEnglish ? "Open to Software & AI Engineering opportunities" : "Aberto a oportunidades em Software & AI Engineering"}
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
              {profile.title}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{profile.title}</span>
            </h1>
            <p className="max-w-xl text-lg text-muted leading-relaxed">
              {isEnglish ? "Computer Engineer designing enterprise solutions with Python, AI, APIs and intelligent automation." : profile.subtitle}
            </p>
          </div>

          <p className="max-w-2xl text-base text-slate-300 leading-relaxed">
            {isEnglish ? "Around 5 years developing enterprise automation, system integration, data and artificial intelligence solutions — from business discovery to production evolution." : profile.bio}
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface/60 px-4 py-3 text-sm text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-light" />
                {isEnglish ? ["Python, REST APIs, SQL, Git & Docker", "AI, OCR & intelligent automation", "System integration & data solutions", "Architecture, BPMN & process analysis"][highlights.indexOf(item)] : item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#projetos"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-light hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
            >
              {isEnglish ? "GitHub & portfolio" : "GitHub & portfólio"}
            </Link>
            <Link
              href="#contato"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:text-primary-light"
            >
              {isEnglish ? "Get in touch" : "Entrar em contato"}
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-primary/5 to-transparent blur-3xl" />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-primary/40 shadow-[0_0_60px_rgba(59,130,246,0.22)]">
              <Image
                src="/profile-portrait.png"
                alt={`${profile.name} — ${isEnglish ? "professional portrait" : "retrato profissional"}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-primary/5" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>

            <div className="absolute -bottom-4 -left-4 z-10 animate-float rounded-2xl border border-border glass px-4 py-3 text-center shadow-xl sm:-left-6">
              <p className="text-xs text-muted">{isEnglish ? "Experience" : "Experiência"}</p>
              <p className="text-2xl font-bold text-primary-light">
                {profile.experienceYears}
              </p>
              <p className="text-xs text-slate-400">{isEnglish ? "in technology" : "anos em tecnologia"}</p>
            </div>

            <div className="absolute -top-4 -right-4 z-10 max-w-[190px] animate-float rounded-2xl border border-border glass px-4 py-3 text-center shadow-xl [animation-delay:1s] sm:-right-6">
              <p className="text-xs text-muted">{isEnglish ? "Current" : "Atual"}</p>
              <p className="text-sm font-semibold leading-snug text-foreground">
                {profile.company}
              </p>
              <p className="mt-1 text-xs leading-snug text-primary-light">
                {profile.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
