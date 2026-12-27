# Studio

Zach's design reference library and shadcn playground. It is not a client site and not a starter template. Client sites get their own repos.

## Where To Look

Read only the file the task needs.

- `docs/glossary-ui-ux.md`: how things interact and feel
- `docs/glossary-visual-styles.md`: how things look
- `docs/glossary-accessibility.md`: how everyone can use it
- `docs/glossary-seo.md`: how people find the site
- `docs/glossary-code.md`: what the code words mean
- `docs/glossary-legal.md`: how to stay out of legal trouble
- `docs/glossary-security.md`: how to avoid being hacked
- `docs/stack.md`: which hosting, domain, database and other services to use
- `docs/app-rules.md`: extra rules for a site with logins or saved records
- `docs/business/`: blank pricing, proposal and contract templates
- `references/sites.md` and `references/images/`: sites Zach likes, and why
- `playground/`: Next.js, React, TypeScript, Tailwind CSS and shadcn/ui (Base UI)

## Skills

| Job | Skill | What It Does |
|---|---|---|
| Save | `save-to-studio` | Files a reference, term, library or lesson in the right place |
| Start | `new-site` | Makes a separate repo with the stack and skills set up |
| Brand Kit | `brand-kit`, then `impeccable` | Collects the real brand, then designs from it |
| Design | `design-studio` | Compares layouts and tunes the look in a live panel |
| Library | `library`, then `shadcn` | Picks the piece, then installs it correctly |
| Safety | `safety-audit` | Finds legal and security problems, fixes what it can |
| Verify | `verify` | Runs every automatic check before a commit |
| Deploy | `deploy` | Makes it fast, findable and live, after the safety audit |

## Commands

Run these from `playground/`: `npm install`, `npm run dev`, `npm run build`, `npm run check`.

## Code Rules

- Read `playground/AGENTS.md` before writing Next.js code.
- Edit styles where they are defined. Never use `!important` or stack override CSS.
- Colors, sizes, spacing and radius live only in `playground/src/app/globals.css`, and fonts in `playground/src/design/fonts.ts`. Use tokens such as `bg-primary`, `heading-1` and `py-section`, not hex values or `text-4xl`.
- `playground/src/design/` and `route.dev.ts` are copied into every new site. A change there changes all future sites, so test it.
- Use an installed shadcn component before writing or installing another. One library per job. Run `shadcn` commands from `playground/`.
- These are Base UI components: use `render={<Button />}`, not `asChild`.
- Try new things in `playground/src/app/scratch/page.tsx`.
- Matching parts look and behave the same everywhere. Headings, buttons and labels use title case.
- Before saying it is done, run `npm run check` and look at 375px and 1280px widths.

## Design

- `impeccable` is the only design skill. Do not add others.
- Never build a real site here. Use `new-site`, then run `brand-kit` and `/impeccable init` in the new repo.
- No invented reviews, stats, prices or claims. Use clear placeholders.

## Working With Zach

- He is new to React. Explain in plain words and name the correct term.
- Recommend one option and say so if he is wrong or going off track. End with one next step.
- When he describes something without knowing the word, give him the term and offer to save it with `save-to-studio`.
- Never commit secrets, client details or signed documents.
