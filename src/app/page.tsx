import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Stacks } from "@/components/Stacks";
import { getGitHubRepos } from "@/lib/github";

export default async function Home({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const repos = await getGitHubRepos();
  const { lang } = await searchParams;
  const language = lang === "en" ? "en" : "pt";

  return (
    <LanguageProvider initialLanguage={language}>
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <About />
        <Impact />
        <Experience />
        <Stacks />
        <Projects repos={repos} />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
