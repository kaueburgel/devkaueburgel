"use client";

import Link from "next/link";
import { profile } from "@/lib/profile";
import { LanguageSwitcher, useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const { language } = useLanguage();
  const navLinks = language === "en"
    ? [{ href: "#sobre", label: "About" }, { href: "#impacto", label: "Impact" }, { href: "#experiencia", label: "Experience" }, { href: "#stacks", label: "Skills" }, { href: "#projetos", label: "Projects" }, { href: "#contato", label: "Contact" }]
    : [{ href: "#sobre", label: "Sobre" }, { href: "#impacto", label: "Impacto" }, { href: "#experiencia", label: "Experiência" }, { href: "#stacks", label: "Stacks" }, { href: "#projetos", label: "Projetos" }, { href: "#contato", label: "Contato" }];
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/60 glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4" aria-label={language === "en" ? "Main navigation" : "Navegação principal"}>
        <Link
          href="/"
          className="max-w-[160px] truncate font-mono text-xs font-semibold tracking-wider text-primary-light sm:max-w-none sm:text-sm"
        >
          devkaueburgel
          <span className="text-foreground">.vercel.app</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-primary-light"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-border px-4 py-2 text-sm text-muted transition-all hover:border-primary/50 hover:text-foreground sm:inline-flex"
          >
            GitHub
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-all hover:bg-primary-light hover:shadow-[0_0_24px_rgba(59,130,246,0.4)] sm:inline-flex"
          >
            LinkedIn
          </Link>
        </div>
      </nav>
    </header>
  );
}
