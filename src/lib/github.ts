export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

const GITHUB_USERNAME = process.env.GITHUB_USERNAME ?? "kaueburgel";
const featuredRepositories = new Set([
  "devkaueburgel",
  "n8n-bot-clima",
  "py-clear-bank",
]);

const repoOverrides: Record<
  string,
  { description?: string; highlight?: boolean }
> = {
  "n8n-bot-clima": {
    description:
      "Bot Telegram para consulta de clima em tempo real. Workflow n8n com OpenWeather API, validação de dados e tratamento de erros.",
    highlight: true,
  },
  "py-clear-bank": {
    description:
      "Desafio final ClearBank — análise de transações bancárias com Python, Jupyter e visualização de dados financeiros.",
    highlight: true,
  },
  devkaueburgel: {
    description:
      "Landing page pessoal — portfólio moderno com integração GitHub, stack de automação e IA.",
    highlight: true,
  },
};

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`,
      {
        headers,
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return getFallbackRepos();
    }

    const repos: GitHubRepo[] = await response.json();

    return repos
      .filter(
        (repo) =>
          featuredRepositories.has(repo.name) &&
          !repo.fork &&
          !repo.archived,
      )
      .map((repo) => ({
        ...repo,
        description:
          repoOverrides[repo.name]?.description ?? repo.description,
      }))
      .sort((a, b) => {
        const aHighlight = repoOverrides[a.name]?.highlight ? 1 : 0;
        const bHighlight = repoOverrides[b.name]?.highlight ? 1 : 0;
        return bHighlight - aHighlight;
      });
  } catch {
    return getFallbackRepos();
  }
}

function getFallbackRepos(): GitHubRepo[] {
  return [
    {
      id: 1,
      name: "n8n-bot-clima",
      description: repoOverrides["n8n-bot-clima"].description!,
      html_url: "https://github.com/kaueburgel/n8n-bot-clima",
      homepage: null,
      language: "n8n",
      topics: ["automation", "n8n", "telegram-bot", "weather-api"],
      stargazers_count: 0,
      forks_count: 0,
      updated_at: new Date().toISOString(),
      fork: false,
      archived: false,
    },
    {
      id: 2,
      name: "py-clear-bank",
      description: repoOverrides["py-clear-bank"].description!,
      html_url: "https://github.com/kaueburgel/py-clear-bank",
      homepage: null,
      language: "Jupyter Notebook",
      topics: ["python", "data-analysis", "finance"],
      stargazers_count: 0,
      forks_count: 0,
      updated_at: new Date().toISOString(),
      fork: false,
      archived: false,
    },
    {
      id: 3,
      name: "devkaueburgel",
      description: repoOverrides["devkaueburgel"].description!,
      html_url: "https://github.com/kaueburgel/devkaueburgel",
      homepage: null,
      language: "TypeScript",
      topics: ["portfolio", "nextjs", "automation"],
      stargazers_count: 0,
      forks_count: 0,
      updated_at: new Date().toISOString(),
      fork: false,
      archived: false,
    },
  ];
}

export function getLanguageColor(language: string | null): string {
  const colors: Record<string, string> = {
    Python: "#3b82f6",
    TypeScript: "#60a5fa",
    JavaScript: "#fbbf24",
    CSS: "#a78bfa",
    "Jupyter Notebook": "#f97316",
    n8n: "#22d3ee",
  };

  return colors[language ?? ""] ?? "#38bdf8";
}
