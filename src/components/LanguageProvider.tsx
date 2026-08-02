"use client";

import Link from "next/link";
import { createContext, useContext, useEffect } from "react";

type Language = "pt" | "en";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function LanguageProvider({ children, initialLanguage = "pt" }: { children: React.ReactNode; initialLanguage?: Language }) {

  useEffect(() => {
    document.documentElement.lang = initialLanguage === "pt" ? "pt-BR" : "en";
  }, [initialLanguage]);

  return (
    <LanguageContext.Provider value={{ language: initialLanguage, setLanguage: () => {} }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export function LanguageSwitcher() {
  const { language } = useLanguage();

  return (
    <div className="flex rounded-full border border-border bg-surface-elevated p-1 text-xs font-semibold" aria-label="Language selector">
      <Link href="/?lang=pt" aria-current={language === "pt" ? "page" : undefined} className={`rounded-full px-2.5 py-1 transition-colors ${language === "pt" ? "bg-primary text-white" : "text-muted hover:text-foreground"}`}>
        PT
      </Link>
      <Link href="/?lang=en" aria-current={language === "en" ? "page" : undefined} className={`rounded-full px-2.5 py-1 transition-colors ${language === "en" ? "bg-primary text-white" : "text-muted hover:text-foreground"}`}>
        EN
      </Link>
    </div>
  );
}
