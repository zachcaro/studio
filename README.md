# Studio

My reference library for designing websites with Claude Code, plus a playground for trying shadcn/ui components.

| Folder | What It Is |
|---|---|
| `docs/` | Four glossaries (UI/UX, visual styles, SEO, code) and business templates |
| `playground/` | A working Next.js app with every shadcn/ui component installed |
| `references/` | Sites I like, and screenshots |
| `.claude/skills/` | The three jobs below, plus my ranked library list in `library/libraries.md` |
| `CLAUDE.md` | Instructions Claude Code reads every session |

## Run the Playground

Install [Node.js](https://nodejs.org) 20.19 or newer (the current LTS is best), then:

```bash
cd playground
npm install
npm run dev
```

Open http://localhost:3000.

- `/` is a plain sample page
- `/components` shows the common components
- `/scratch` is a blank page to mess with: `playground/src/app/scratch/page.tsx`

## The Three Jobs

| Job | Type This | What Happens |
|---|---|---|
| Brand Kit | `/brand-kit` | Collects the business's logo, colors, voice and facts. [Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) then designs each screen from them. |
| Library | `/library` | Picks the right component or animation. The official [shadcn skill](https://ui.shadcn.com/docs/skills) (MIT) installs it. |
| Deploy | `/deploy` | Checks speed, SEO and GEO, and safety, then previews and launches. |

Claude also uses them on its own when the task fits.

## Start a Client Site

Skills only work in the repo they live in. Make a new repo for the client, then copy the `.claude` folder from here into it. Start with `/brand-kit`.

To practice here first: `/impeccable critique playground/src/app/page.tsx`
