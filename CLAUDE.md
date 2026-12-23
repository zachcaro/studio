# Studio

Zach's design reference library and shadcn playground. It is not a client site and not a starter template. Client sites get their own repos.

## Where To Look

Read only the file the task needs.

- `docs/glossary-ui-ux.md`: how things interact and feel
- `docs/glossary-visual-styles.md`: how things look
- `docs/glossary-seo.md`: how people find the site
- `docs/glossary-code.md`: what the code words mean
- `docs/business/`: blank pricing, proposal and contract templates
- `references/sites.md` and `references/images/`: sites Zach likes, and why
- `references/libraries.md`: ranked component libraries
- `playground/`: Next.js, React, TypeScript, Tailwind CSS and shadcn/ui (Base UI)

## Commands

Run these from `playground/`: `npm install`, `npm run dev`, `npm run build`, `npm run lint`.

## Code Rules

- Read `playground/AGENTS.md` before writing Next.js code.
- Edit styles where they are defined. Never use `!important` or stack override CSS.
- Colors, fonts and radius live only in `playground/src/app/globals.css`. Use tokens such as `bg-primary`, not hex values.
- Use an installed shadcn component before writing or installing another. One library per job.
- These are Base UI components: use `render={<Button />}`, not `asChild`.
- Try new things in `playground/src/app/scratch/page.tsx`.
- Matching parts look and behave the same everywhere. Headings, buttons and labels use title case.
- Before saying it is done, run the build and check 375px and 1280px widths.

## Design

- Use the `impeccable` skill for design work. Do not add other design skills.
- Save `/impeccable init` for client repos. It writes that client's `PRODUCT.md` and `DESIGN.md`.
- No invented reviews, stats, prices or claims. Use clear placeholders.

## Working With Zach

- He is new to React. Explain in plain words and name the correct term.
- Recommend one option and say so if he is wrong or going off track. End with one next step.
- When he describes something without knowing the word, give him the term and offer to add it to the right glossary. Keep tables A–Z.
- Never commit secrets, client details or signed documents.
