"use client";

import { profile } from "@/lib/profile";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const year = new Date().getFullYear();
  const { language } = useLanguage();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {year} {profile.name}. {language === "en" ? "All rights reserved." : "Todos os direitos reservados."}
        </p>
        <p className="font-mono text-xs">
          {language === "en" ? "Built with Next.js · GitHub API integration" : "Construído com Next.js · Integração GitHub API"}
        </p>
      </div>
    </footer>
  );
}
