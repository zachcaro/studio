# {{SITE_NAME}}

A website built with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui (Base UI).

## Read First

- `brand/brand.md`: the business, its voice and its facts
- `PRODUCT.md` and `DESIGN.md`: created by Impeccable as the work goes on
- `AGENTS.md`: before writing Next.js code

Until `DESIGN.md` exists, the current look is an unstyled placeholder, not the client's brand. Treat the design as new work. Do not preserve or document the default font, grays or layout.

## Order of Work

1. `brand-kit`: collect the brand, set the direction, build one screen at a time with `impeccable`
2. `library`: when a page needs a component or motion. `shadcn` installs it.
3. `deploy`: before anything goes live

## Rules

- Site name, address and description live in `src/lib/site.ts`. Do not repeat them elsewhere.
- Colors, fonts and radius live in `src/app/globals.css`. Use tokens such as `bg-primary`, not hex values.
- Edit styles where they are defined. Never use `!important` or stack override CSS.
- Only Button is installed. Add others with `npx shadcn@latest add [name]` when a page needs them.
- Base UI components use `render={<Button />}`, not `asChild`.
- Matching parts look and behave the same everywhere. Headings, buttons and labels use title case.
- Never invent reviews, prices, awards or facts.
- Never commit secrets, signed documents or private client details.
- Add each new page to `src/app/sitemap.ts`.
- Before saying it is done, run `npm run build` and `npm run lint`, and check 375px and 1280px widths.

## Working With Zach

He is new to React. Explain in plain words, name the correct term, recommend one option, and end with one next step.
