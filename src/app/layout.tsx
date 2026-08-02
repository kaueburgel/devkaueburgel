import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description:
    "Senior Software Engineer e AI Engineer: soluções corporativas com Python, Backend, Generative AI, REST APIs, System Integration, SQL, Docker e Intelligent Automation.",
  keywords: [
    "Software Engineer",
    "AI Engineer",
    "Python",
    "Backend",
    "Generative AI",
    "REST APIs",
    "System Integration",
    "SQL",
    "Docker",
    "Solution Architecture",
    "Intelligent Automation",
  ],
  authors: [{ name: profile.name }],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=3",
  },
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description:
      "Soluções corporativas com Python, IA, APIs, integração de sistemas e automação inteligente.",
    type: "website",
    locale: "pt_BR",
    url: profile.siteUrl,
  },
  metadataBase: new URL(profile.siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased">
        <div className="relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 grid-bg opacity-30" />
          <a href="#conteudo" className="sr-only fixed left-4 top-4 z-[60] rounded-md bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-white">
            Pular para o conteúdo
          </a>
          {children}
        </div>
      </body>
    </html>
  );
}
