# Studio

My reference library for designing websites with Claude Code, plus a playground for trying shadcn/ui components.

| Folder | What It Is |
|---|---|
| `docs/` | Seven glossaries (UI/UX, visual styles, accessibility, SEO, code, legal, security) and business templates, plus the default services in `stack.md` and app rules in `app-rules.md` |
| `playground/` | A working Next.js app with every shadcn/ui component and the Design Studio |
| `references/` | Sites I like, and screenshots |
| `.claude/skills/` | The skills below, plus the component library in `library/` |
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
| 2 | Studio | Type `/new-site` and give it a name | A site with every shadcn component, the Design Studio, skills and checks built in |
| 3 | New site | Read the plan Claude drafts in `docs/plan.md`, and approve it. A client approves it in writing | Agreement on what gets built |
| 4 | New site | Put screenshots you like in `brand/references/` and say what you like about each in `notes.md` | A mood board Claude can follow |
| 5 | New site | Open its folder in Claude Code and type `/brand-kit` | Real facts, one direction, a home page |
| 6 | New site | Tune it in the Design Studio. Compare two or three layouts, pick one, delete the rest | A look you chose |
| 7 | New site | Build one page at a time. `/library` finds pieces, `/impeccable critique` finds weak spots | Finished pages |
| 8 | New site | Claude runs `verify` before each commit. You can type `/verify` any time | Problems caught early |
| 9 | New site | Type `/safety-audit` after adding a form, login, payment or tracking script | Legal and security risks listed |
| 10 | New site | Type `/deploy` | A preview to approve, then a launch |
| 11 | Either | Type `/save-to-studio` with what you learned | A better start next time |

Skills and the Design Studio are copied into each site. To give an older site the newest ones, ask Claude in the studio to "update oak-hill-golf". Its own colors, fonts and options stay as they are.

## What Each File in a Site Is For

| File | Answers | Written By |
|---|---|---|
| `AGENTS.md` | Where to find the right Next.js docs | Next.js. Leave it alone |
| `brand/brand.md` | What is true about the business? | `/brand-kit`, checked by you |
| `brand/references/` | What do I like? | You: screenshots plus `notes.md` |
| `CLAUDE.md` | What rules does Claude follow here? | The studio |
| `docs/launch.md` | What data is collected, who owns each account, and is it ready to launch? | Claude, checked by you |
| `docs/plan.md` | Who is it for, what gets built, and was it approved? | `/new-site` drafts it, you confirm |
| `DESIGN.md` | How does it look, and why? | `/impeccable document`, after the first page |
| `PRODUCT.md` | Impeccable's copy of the goal and visitors | `/impeccable init`, from the plan |

The real colors, fonts and sizes live in the code, where the Design Studio saves them. `DESIGN.md` describes them. `npm run check` warns when it is out of date.

## Business Templates

Blanks in `docs/business/`. None are needed until a real client is interested, and none go to a client as they are.

| File | Who Sees It | What To Do |
|---|---|---|
| `contract.md` | A lawyer | A list of points for a real contract. Not a contract |
| `pricing.md` | Only you | Work out your price |
| `proposal.md` | The client | Ask Claude to fill it in, paste it into Google Docs, send it as a PDF |

Keep filled-in copies in Google Drive, not in this repo.

## The Design Studio

A panel on every page while you work. Run `npm run dev`, then press the button in the bottom left, or Alt + D (Option + D on a Mac). It never appears on the live site.

| Tab | What You Can Change |
|---|---|
| Colors | Every light and dark mode color, in OKLCH, with a warning when text is too hard to read |
| Type | Heading, body and mono fonts, and the size, weight, line height and letter spacing of each |
| Layout | Corners, density, spacing, page width, lines, shadows and motion speed |
| Components | Buttons, fields, cards, menus, windows, badges, tabs and other shadcn parts, one kind at a time |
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
- `/components` shows every shadcn component. New sites have this page too, only while you work
- `/extras` shows the defaults for what shadcn cannot do: a map, a diagram, a Sankey chart and a heatmap
- `/scratch` is a blank page to mess with: `playground/src/app/scratch/page.tsx`

To practice design here: `/impeccable critique playground/src/app/page.tsx`
