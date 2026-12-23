# Studio

My reference library for designing websites with Claude Code, plus a playground for trying shadcn/ui components.

| Folder | What It Is |
|---|---|
| `docs/` | Six glossaries (UI/UX, visual styles, SEO, code, legal, security) and business templates |
| `playground/` | A working Next.js app with every shadcn/ui component installed |
| `references/` | Sites I like, and screenshots |
| `.claude/skills/` | The skills below, plus my ranked library list in `library/libraries.md` |
| `CLAUDE.md` | Instructions Claude Code reads every session |

## Make a Site

The studio is the workshop. Each site gets its own folder and its own private repo.

| Step | Where | Do This |
|---|---|---|
| 1 | Studio | Any time you see a site you like, type `/save-to-studio` with the link and what you like |
| 2 | Studio | Type `/new-site` and give it a name. It suggests two or three references that fit |
| 3 | New site | Open the new folder in Claude Code and type `/brand-kit` |
| 4 | New site | Build one page at a time. `/library` helps when a page needs a piece |
| 5 | New site | Type `/safety-audit` after adding a form, login, payment or tracking script |
| 6 | New site | Type `/deploy` to check it, preview it, then launch. It runs the safety audit too |
| 7 | Either | Type `/save-to-studio` to keep a new reference, term, library or lesson |

Each site reads the references and glossaries straight from this folder, so new ones show up in every site. Keep the studio and your sites side by side in one folder, and do not rename the studio. The references chosen for a site are also saved inside it.

Skills are copied. Existing sites keep the ones they started with, and changes here only reach new sites.

## The Three Jobs

| Job | Type This | What Happens |
|---|---|---|
| Brand Kit | `/brand-kit` | Collects the business's logo, colors, voice and facts. [Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) then designs each screen from them. |
| Library | `/library` | Picks the right component or animation. The official [shadcn skill](https://ui.shadcn.com/docs/skills) (MIT) installs it. |
| Deploy | `/deploy` | Checks speed, SEO and GEO, and safety, then previews and launches. |

`/save-to-studio`, `/new-site` and `/safety-audit` support these three. The audit lowers risk. It does not replace a lawyer.

Claude also uses them on its own when the task fits.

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

To practice design here: `/impeccable critique playground/src/app/page.tsx`
