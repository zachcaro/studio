---
name: brand-kit
description: Collects a business's real brand (logo, colors, fonts, voice, photos, facts) and turns it into one design system Claude follows on every page. Use when starting a client or portfolio site, when someone shares a logo or existing website, or when pages stop matching each other.
argument-hint: "[business name or website]"
---

# Brand Kit

The brand kit is the facts about one business. Impeccable is the designer that uses them. Work in that business's own repo. If this is `studio`, run `/new-site` first.

## 1. Collect

Look at the current website, logo files and photos before asking anything. Then ask for what is missing, three questions at most at a time. The goal and visitors are in `docs/plan.md`. Get that approved first, and do not write them again in `brand.md`.

If `brand/brand.md` exists, start from it. Save files in `brand/`: `logo/`, `photos/`, `references/` (the mood board: screenshots plus `notes.md`), and `brand.md` with this shape:

```markdown
# [Business]

## Facts
Name, address, phone, hours, services, prices. Note where each came from.

## Look
Logo files, exact colors, fonts, and what must not change.

## Voice
Three words, one sentence that sounds like them, one that does not.

## References
The two or three that matter most from `references/notes.md`, and the one job each has.

## Missing
What the client still owes.
```

- Take colors from the logo file, not from memory.
- Check that fonts and photos are allowed on a website.
- Never invent reviews, awards, prices, history or numbers. Put gaps under Missing.

## 2. Set the Direction

1. Run `/impeccable init`. It writes `PRODUCT.md`. Fill it from `docs/plan.md` and `brand/brand.md` instead of asking again.
2. Read `brand/references/notes.md` and look at every screenshot next to it. Follow the notes: "Like" says what to borrow, "Skip" says what to leave. If Zach drops in images without notes, ask what he likes about each and write it down. If none are chosen, suggest two or three from the studio's `references/sites.md`. Give each one job, such as type from one and photo layout from another, so styles do not get mixed.
3. Propose one visual direction in three sentences, based on something true about the place. Get a yes before building.
4. Put colors, sizes, spacing and radius in the site's `globals.css`, and fonts in `src/design/fonts.ts`. Zach can then tune them in the Design Studio (Alt + D). Set text and background pairs together and check contrast (4.5:1 for body text).

## 3. Build Screen by Screen

1. List the screens and the job of each one.
2. Build the home page first with Impeccable, at phone width and then desktop. If a big layout choice is open, build two versions as a design option (`design-studio`) and let Zach compare.
3. Get approval, delete the losing versions, then run `/impeccable document`. It writes `DESIGN.md` from what was really built.
4. Build one screen at a time from `DESIGN.md`. Run `/impeccable critique` on each and fix the biggest problems before starting the next.

## Avoid the AI Look

Ask of every section: could a competitor swap in their name and keep it? If so, redo it with a real photo, detail or fact. Common giveaways are purple gradients, glowing blobs, three identical icon cards, a pill label over every heading, and vague headlines.

## Done When

- `brand/brand.md`, `PRODUCT.md`, `DESIGN.md` and `globals.css` agree with each other.
- Every page uses tokens. No loose hex values.
- Nothing on the site is made up.
