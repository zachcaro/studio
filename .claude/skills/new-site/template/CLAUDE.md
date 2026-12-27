# {{SITE_NAME}}

A website built with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui (Base UI).

## Read First

- `docs/plan.md`: goal, features, pages and build order. Do not build pages until Zach confirms it is approved
- `brand/brand.md`: the business, its voice and its facts
- `PRODUCT.md`: Impeccable's copy of the goal and visitors. Write it from `docs/plan.md`, which wins if they differ. Do not ask Zach again
- `DESIGN.md`: the look, in words. Impeccable writes it after the first page. If it disagrees with `globals.css`, the code is right
- `AGENTS.md`, loaded below: before writing Next.js code

@AGENTS.md

Until `DESIGN.md` exists, the current look is an unstyled placeholder, not the client's brand. Treat the design as new work. Do not preserve or document the default font, grays or layout.

## This Site's Documents

- `docs/launch.md`: data collected, account owners, ways in and launch checks. Update it in the same change as any form, script or service
- Logins or saved records: stop and tell Zach. Once agreed, copy `{{STUDIO_PATH}}/docs/app-rules.md` to `docs/app.md` and finish it before launch

## Zach's Studio

`{{STUDIO_PATH}}` holds Zach's references and glossaries, shared by all his sites. Open only the file you need:

- `references/sites.md` and `references/images/`: sites he likes, by style and use
- `docs/stack.md`: which hosting, domain, database and other services to use. Check before adding one.
- `docs/glossary-visual-styles.md`, `docs/glossary-ui-ux.md`, `docs/glossary-accessibility.md`, `docs/glossary-seo.md`, `docs/glossary-code.md`, `docs/glossary-legal.md`, `docs/glossary-security.md`: what he means by a term. Check when he uses a style name or a word that could mean two things.

The two or three references chosen for this site are in `brand/brand.md`, with screenshots and notes in `brand/references/`. Follow those; do not blend in the rest of the collection. If the studio folder is missing, work from `brand/`.

## Order of Work

1. `docs/plan.md`: get it approved first
2. `brand-kit`: collect the brand, set the direction, build one screen at a time with `impeccable`
3. `design-studio`: compare layouts and tune colors, type and spacing on the real page
4. `library`: when a page needs a component or motion. `shadcn` installs it.
5. `safety-audit`: after adding a form, login, payment, embed or tracking script
6. `verify`: before every commit
7. `deploy`: before anything goes live

Use `save-to-studio` when Zach finds a reference or term worth keeping.

## Rules

- Site name, address and description live in `src/lib/site.ts`. Do not repeat them elsewhere.
- Colors, sizes, spacing and radius live in `src/app/globals.css`, and fonts in `src/design/fonts.ts`. The Design Studio panel edits both, so read them again before changing them.
- Use `bg-primary` and other tokens, not hex values. Use `heading-1` to `heading-4` for headings, and `py-section`, `gap-group`, `max-w-page` and `px-gutter` for spacing. Anything else is out of the panel's reach.
- When a layout choice is unclear, offer to add it as a design option instead of guessing. Delete the losing version once Zach picks.
- Edit styles where they are defined. Never use `!important` or stack override CSS.
- Every shadcn component is already in `src/components/ui`, connected to the Design Studio. Use those before adding anything, and do not reinstall or overwrite them. Unused ones add about 23 KB of styles to the live site and no scripts, so leave them unless speed is a problem at launch. `/components` shows them all while you work.
- For what shadcn cannot do, such as maps, Sankey charts and diagrams, use the default in the `library` skill.
- After the look changes, run `/impeccable document` so `DESIGN.md` matches the code. `npm run check` warns when it is out of date.
- Base UI components use `render={<Button />}`, not `asChild`.
- Matching parts look and behave the same everywhere. Headings, buttons and labels use title case.
- Never invent reviews, prices, awards or facts.
- Ask before adding a login, database, tracker or embed. Each one adds legal or security risk.
- Never commit secrets, signed documents or private client details.
- Do not turn on Impeccable hooks, or add a skill, plugin or MCP server, without asking. Each one can run code on this computer.
- Add each new page to `src/app/sitemap.ts`.
- Before saying it is done, run `npm run check`, and look at 375px and 1280px widths.

## Working With Zach

He is new to React. Explain in plain words, name the correct term, recommend one option, and end with one next step.
