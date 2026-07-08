import { profile } from "@/lib/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {year} {profile.name}. Todos os direitos reservados.
        </p>
        <p className="font-mono text-xs">
          Construído com Next.js · Integração GitHub API
        </p>
      </div>
    </footer>
  );
}
