---
name: verify
description: Checks that a website change really works before it is committed or called done. Runs lint, build, SEO, GEO, security and house-rule checks, then looks at the page. Use before every commit and whenever Zach asks if something works or is ready.
---

# Verify

## 1. Run the Checks

From the site's root (`playground/` in the studio):

```bash
npm run check
```

Fix every FAIL in the source and run it again. Mention each WARN you leave and why.

## 2. Look at It

Open each page you changed at 375px and 1280px wide. Click what you changed, use it with the keyboard, and check the browser console for errors. If the site has a dark mode, check that too. If you cannot open a browser, say so instead of claiming it works.

## 3. Go Deeper When Needed

| The Change | Also Run |
|---|---|
| A new or redesigned page | `/impeccable audit` on that page, for accessibility and speed |
| A form, login, payment, embed or tracking script | `/safety-audit` |
| Going live | `/deploy` |

Tell Zach in two or three lines what passed, what is left and what was not checked. Never call a site compliant, unhackable or fully accessible.
