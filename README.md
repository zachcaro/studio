# Studio

My reference library for designing websites with Claude Code, plus a playground for trying shadcn/ui components.

| Folder | What It Is |
|---|---|
| `docs/` | Four glossaries (UI/UX, visual styles, SEO, code) and business templates |
| `playground/` | A working Next.js app with every shadcn/ui component installed |
| `references/` | Sites I like, screenshots, and ranked libraries |
| `.claude/` | The [Impeccable](https://github.com/pbakaus/impeccable) design skill (Apache 2.0) |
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

## Use Impeccable

Open this repo in Claude Code and type:

```
/impeccable critique playground/src/app/page.tsx
```

It only works inside this repo. To add it to a client repo, run this there, then `/impeccable init`:

```bash
npx impeccable install --providers=claude --scope=project
```
