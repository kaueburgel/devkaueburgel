import Link from "next/link";
import { profile } from "@/lib/profile";

export function Contact() {
  return (
    <section id="contato" className="relative py-24">
      <div className="glow-orb left-1/2 top-0 h-64 w-64 -translate-x-1/2 bg-primary/15" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="font-mono text-sm tracking-[0.2em] text-primary-light uppercase">
          Contato
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Vamos automatizar o seu próximo desafio?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Aberto a conversas sobre RPA, integrações, aplicações web, cloud AWS
          e projetos com IA aplicada ao desenvolvimento.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={`mailto:${profile.email}`}
            className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-light hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
          >
            {profile.email}
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/50"
          >
            Conectar no LinkedIn
          </Link>
        </div>

        <p className="mt-6 text-sm text-muted">{profile.phone}</p>
      </div>
    </section>
  );
}
