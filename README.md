# Studio

My reference library for designing websites with Claude Code, plus a playground for trying shadcn/ui components.

| Folder | What It Is |
|---|---|
| `docs/` | Six glossaries (UI/UX, visual styles, SEO, code, legal, security) and business templates |
| `playground/` | A working Next.js app with every shadcn/ui component and the Design Studio |
| `references/` | Sites I like, and screenshots |
| `.claude/skills/` | The skills below, plus my ranked library list in `library/libraries.md` |
| `CLAUDE.md` | Instructions Claude Code reads every session |

## How the Folders Fit Together

```text
web/                      a plain folder on your computer, not a Git repo
├── studio/               this repo
└── projects/
    ├── oak-hill-golf/    its own private repo
    └── portfolio/        its own private repo
```

`web` needs no code and no GitHub repo. Each folder inside is saved to GitHub on its own, so one client's work never mixes with another's. Keep `web` out of OneDrive, iCloud and Dropbox, because they fight with Git and `node_modules`. Do not rename `studio`.

- To improve the studio, open `web/studio` in Claude Code.
- To work on a site, open `web/projects/[site]`. It reads the references and glossaries from the studio by itself.

## Make a Site

| Step | Where | Do This | You Get |
|---|---|---|---|
| 1 | Studio | See a site you like? Type `/save-to-studio` with the link and what you like | A reference to borrow from |
| 2 | Studio | Type `/new-site` and give it a name | A site with the Design Studio, skills and checks built in |
| 3 | New site | Open its folder in Claude Code and type `/brand-kit` | Real facts, one direction, a home page |
| 4 | New site | Tune it in the Design Studio. Compare two or three layouts, pick one, delete the rest | A look you chose |
| 5 | New site | Build one page at a time. `/library` finds pieces, `/impeccable critique` finds weak spots | Finished pages |
| 6 | New site | Claude runs `verify` before each commit. You can type `/verify` any time | Problems caught early |
| 7 | New site | Type `/safety-audit` after adding a form, login, payment or tracking script | Legal and security risks listed |
| 8 | New site | Type `/deploy` | A preview to approve, then a launch |
| 9 | Either | Type `/save-to-studio` with what you learned | A better start next time |

Skills and the Design Studio are copied into each site. To give an older site the newest ones, ask Claude in the studio to "update oak-hill-golf". Its own colors, fonts and options stay as they are.

## The Design Studio

A panel on every page while you work. Run `npm run dev`, then press Alt + D (Option + D on a Mac). It never appears on the live site.

| Tab | What You Can Change |
|---|---|
| Colors | Every light and dark mode color, in OKLCH, with a warning when text is too hard to read |
| Type | Fonts, and the size, weight, line height and letter spacing of each heading and body text |
| Layout | Corners, density, section spacing, gaps, page width and margins |
| Options | Designs to compare, View As for user roles, and saved looks |

- Changes are a preview until you press **Save to Code**. Then they are written into the real files.
- The crosshair lets you click anything on the page and see what controls it.
- To compare layouts, ask Claude: "Add a design option for the navigation: top bar or side panel."
- To change one single element, use `/impeccable live`.
- View As is a picture of what each role sees. It is not security.

## What Gets Checked

| Check | How | Limit |
|---|---|---|
| Build, lint, SEO, GEO, links, common security mistakes, risky packages | `npm run check` | Catches known mistakes only |
| Accessibility and speed | `/impeccable audit`, Lighthouse | Keyboard and screen reader use need a person |
| Legal and deeper security | `/safety-audit` | Does not replace a lawyer |
| Taste | `/impeccable critique`, and you | No tool can decide this |

## The Three Jobs

| Job | Type This | What Happens |
|---|---|---|
| Brand Kit | `/brand-kit` | Collects the business's logo, colors, voice and facts. [Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) then designs each screen from them. |
| Library | `/library` | Picks the right component or animation. The official [shadcn skill](https://ui.shadcn.com/docs/skills) (MIT) installs it. |
| Deploy | `/deploy` | Checks speed, SEO and GEO, and safety, then previews and launches. |

The other skills support these three. The audit lowers risk. It does not replace a lawyer.

Claude also uses them on its own when the task fits.

## Run the Playground

Install [Node.js](https://nodejs.org) 20.19 or newer (the current LTS is best), then:

```bash
cd playground
npm install
npm run dev
```

Open http://localhost:3000.

- `/` is a plain sample page. Try the Design Studio here
- `/components` shows the common components
- `/scratch` is a blank page to mess with: `playground/src/app/scratch/page.tsx`

To practice design here: `/impeccable critique playground/src/app/page.tsx`
