---
name: design-studio
description: Works with the built-in Design Studio panel, which edits colors, type, spacing and layout choices live and saves them to the code. Use when Zach wants to compare versions of a layout, table or navigation, view the site as different users, add a control or toggle, or finish choosing between designs.
argument-hint: "[compare | control | finish]"
---

# Design Studio

A panel that appears on every page during `npm run dev`. Alt + D opens it (Option + D on a Mac). It never ships to the live site.

| Part | File |
|---|---|
| Colors, sizes and spacing | `src/app/globals.css` |
| Controls and font list | `src/design/tokens.ts` |
| Designs being compared | `src/design/options.json` |
| Fonts in use: heading, body and mono | `src/design/fonts.ts` |
| Saved looks | `src/design/looks.json` |

Alt + D and the button in the bottom left both open it. Zach may have just saved from the panel. Read these files again before editing them.

## Keep the Page Editable

The panel only reaches things that use the shared settings:

- Colors: `bg-primary`, `text-muted-foreground` and the other tokens
- Headings: `heading-1` to `heading-4`, not `text-4xl`
- Spacing: `py-section`, `gap-group`, `max-w-page`, `px-gutter`
- Corners: `rounded-md`, `rounded-lg` and similar, not `rounded-[10px]`
- Components: use the ones in `src/components/ui`. Their files read settings such as `--button-radius`, `--field-scale` and `--card-pad`. If you replace one from shadcn, put those settings back

## Compare Designs

1. Add the option to `src/design/options.json`. Two or three choices, really different from each other:

```json
"navigation": {
  "label": "Navigation",
  "choices": { "top": "Top Bar", "side": "Side Panel" },
  "value": "top"
}
```

2. Read it in the component. The file needs `"use client"`, so keep that component small:

```tsx
const layout = useDesign("navigation")
```

3. Build every choice properly, at phone and desktop widths. Choices should share their parts and data.

For **View As**, add `"preview": true`. It shows what each kind of user would see, and it always goes back to `value` in the code. It is a picture of permissions, not security. Real permissions are checked on the server.

## Add a Control

Add the variable to `:root` in `globals.css`, use it in the page, then add a line to `src/design/tokens.ts`. Do this only for a value used in many places. For one element, use `/impeccable live`.

## Finish

Compare a few options at a time, then decide. When Zach picks one, delete the losing versions, the `useDesign` call and the entry in `options.json`. Remove `"use client"` if nothing else needs it. Then run `/impeccable document` if `DESIGN.md` exists, so it matches, and `verify`. Nothing undecided goes live.
