---
name: save-to-studio
description: Saves a website reference, glossary term, library or lesson to Zach's studio so every site can use it. Use when Zach shares a site or screenshot he likes, asks what a design or code word means and wants to keep it, or says save this, add this reference or add this term.
argument-hint: "[link, screenshot or term]"
---

# Save to Studio

The studio is the one home for references and glossaries. In the studio repo, use the paths below. In a site repo, use the studio folder listed in that site's `CLAUDE.md`. If it is not there, say so and give Zach the finished row to paste later.

## A Website or Screenshot

1. Look at it. If the page will not open, ask for a screenshot. Never describe a site you have not seen.
2. Ask what he likes only if he has not said. Suggest two or three specific things you can see.
3. Add one row to `references/sites.md`, A–Z by site:
   - **Site:** the name, linked
   - **Style:** a term from `docs/glossary-visual-styles.md`. If none fits, add the term there first.
   - **Borrow:** the specific thing, such as "full-width photo with one line of text", not "clean" or "modern"
   - **Use It For:** the kind of page, business or mood it suits
   - **Skip:** what not to take from it
   - **Image:** a link to the screenshot, if there is one
4. Save screenshots in `references/images/` as `site-name-part.png`.

If the site is already listed, update its row.

## A Term

1. Search all the glossaries first. Improve an existing row instead of adding a duplicate.
2. Pick the file: how it feels (`glossary-ui-ux.md`), how it looks (`glossary-visual-styles.md`), who can use it (`glossary-accessibility.md`), how people find it (`glossary-seo.md`), what it is built with (`glossary-code.md`), what could get someone sued (`glossary-legal.md`), or what could get it hacked (`glossary-security.md`). Legal terms need a current official source.
3. Add it to the table it fits, A–Z. If no table fits, add a new heading and table with the same columns.

## A Library or Lesson

- Library: check its license and cost. If it installs through shadcn, add it to `.claude/skills/library/libraries.md` with its `@name`. If not, add it to `outside.md`. Then run `node .claude/skills/library/scripts/registries.mjs sync` to refresh the full list.
- Lesson: change the one skill or rule it affects. Do not start a notes file.

## Finish

Show Zach the row or change. Commit only those files in the studio repo and push. Never save client details, prices or private photos here.
