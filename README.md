# devkaueburgel

Landing page pessoal de **Kauê Bürgel da Silva** — Arquiteto de Hiperautomação.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4
- GitHub API (projetos dinâmicos)

## Desenvolvimento

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|----------|-----------|
| `GITHUB_USERNAME` | Usuário do GitHub (padrão: `kaueburgel`) |
| `GITHUB_TOKEN` | Token opcional para aumentar rate limit da API |

## Deploy

Compatível com [Vercel](https://vercel.com), Netlify ou qualquer plataforma que suporte Next.js.

```bash
npm run build
npm start
```

## Licença

MIT
