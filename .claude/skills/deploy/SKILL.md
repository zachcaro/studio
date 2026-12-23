---
name: deploy
description: Gets a website fast, findable (SEO and GEO), safe and live. Use before launching, when adding page titles, schema, a sitemap or forms, when a site is slow, or when the user says deploy, launch, publish, SEO or GEO.
argument-hint: "[check | preview | launch]"
---

# Deploy

Run in order. Fix problems in the code, then check again. Never publish to a live domain, buy anything or change DNS without a clear yes from Zach.

First read the Next.js guides for this version in `node_modules/next/dist/docs/` before touching metadata, caching or images.

## 1. Findable

Google says optimizing for AI answers is still SEO: https://developers.google.com/search/docs/appearance/ai-features

- Each page has one job, a unique title, a unique description, one main heading and a canonical URL.
- `metadataBase` uses the real domain. `sitemap.ts` and `robots.ts` exist. Each page has a share image.
- Local business: name, address and phone match the Google Business Profile exactly.
- Add LocalBusiness JSON-LD using the most specific type, such as `GolfCourse`. Include only facts visible on the page.
- Answer real customer questions with details only this business knows.
- Old site being replaced: list its URLs and add a permanent redirect for each.

**Skip:** `llms.txt` for Google, a page for every search variation, copied town pages, fake reviews. Never promise rankings.

## 2. Fast

Targets for real visitors: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less (https://web.dev/articles/vitals).

- Pages are static unless they truly need live data.
- Use `next/image` with real sizes. Load the main image early and everything else late.
- Use `next/font`, with two families at most.
- Keep `"use client"` on small pieces, not whole pages.
- Every outside script (chat, maps, tracking) needs a reason. Load it late.

## 3. Safe

- Secrets live in environment variables. Nothing secret starts with `NEXT_PUBLIC_`.
- Forms: check input on the server, block spam, limit repeats, and show clear success and error messages. Send a real test.
- Run `npm audit --omit=dev`. Add basic security headers.
- Collecting personal details needs a privacy page.

## 4. Check

Start the finished build with `npm run build` and `npm start`, then in another terminal:

```bash
node .claude/skills/deploy/scripts/check-site.mjs http://localhost:3000
npx lighthouse http://localhost:3000 --view
```

Adjust the script path if the site is in a subfolder. Fix every FAIL and explain any WARN you leave. Lighthouse is a lab test: it cannot measure INP, and its score moves between runs. Test keyboard use, a 375px screen and every form by hand.

## 5. Preview, Then Launch

Default host: Vercel. Its free plan is for personal, non-commercial use, so client sites need Pro. Confirm current terms and price first: https://vercel.com/pricing

1. Connect the repo and deploy a preview. Vercel hides previews from search, so a `noindex` FAIL is expected there but not on the live site.
2. Get approval on the preview link.
3. The client owns the domain. Ask before changing DNS, and never touch email (MX) records.
4. Launch, then run the check again on the live address.
5. Set up Search Console, submit the sitemap, and add the site to the Google Business Profile.
6. Record how to undo it: the last good deployment and any DNS changes.

After about a month, look at real numbers: calls, bookings, forms, searches and Core Web Vitals. Leads matter more than scores.

## Website or App?

A **website** shows information and sends people to call, book or buy. It needs no database. Use the client's existing booking tool.

An **app** has logins, saved data or staff tools. It also needs a database, permissions, backups, tests, error tracking and ongoing support. If a request crosses that line, stop and tell Zach. Scope and price it as a separate project.
