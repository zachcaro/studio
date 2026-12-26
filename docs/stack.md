# Stack

The default services for Zach's sites, checked December 2026. Prices and terms change, so check the linked page before quoting a client. Listing a service here does not install it. Add one only when a site needs it.

## Every Website

| Job | Default | Notes |
|---|---|---|
| Analytics | [Vercel Web Analytics](https://vercel.com/docs/analytics) | |
| Code | Next.js, React, shadcn/ui, Tailwind CSS, TypeScript | Already set up by `new-site` |
| Domain | [Porkbun](https://porkbun.com) | Client's own account. See below |
| Hosting | [Vercel](https://vercel.com/pricing) | See below |

## Only When Needed

| Job | Default | Notes |
|---|---|---|
| Business email | [Google Workspace](https://workspace.google.com) | For a mailbox people write to |
| Content editing | [Sanity](https://www.sanity.io/docs/nextjs/cache-components) | When the client edits their own pages. Needs a specific setup with Cache Components |
| Database | [Neon](https://neon.com) | Add through the [Vercel Marketplace](https://vercel.com/docs/marketplace-storage) |
| Database code (ORM) | [Drizzle](https://orm.drizzle.team) | |
| Dependency updates | [Dependabot](https://docs.github.com/en/code-security/dependabot) | |
| Email sent by the site | [Resend](https://resend.com) | Form notices and receipts |
| Errors and app analytics | [PostHog](https://posthog.com) | |
| File uploads | [Vercel Blob](https://vercel.com/docs/vercel-blob/usage-and-pricing) | Downloads can cost extra |
| Forms | Next.js forms with [Zod](https://zod.dev) | Zod checks what people type |
| Logins | [Better Auth](https://better-auth.com/docs/integrations/next) | With Cache Components, read the session inside Suspense |
| Payments | [Stripe](https://stripe.com) | |
| Scheduled tasks | [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs) | |
| Spam protection | [Vercel BotID](https://vercel.com/docs/botid) | Basic checks are free |
| Tests | [Playwright](https://playwright.dev) | Clicks through the site like a visitor |
| Uptime alerts | [UptimeRobot](https://uptimerobot.com) | |

## Domains

- The client creates their own Porkbun account, pays with their own card and adds Zach as an [authorized user](https://porkbun.com/llms/kb/220).
- A domain the client already owns can stay where it is. [Change its website records](https://vercel.com/docs/migrate/zero-downtime) to point to Vercel, and leave email records alone.

## Hosting

- Vercel's free plan is for [personal, non-commercial use](https://vercel.com/legal/terms). Move to [Pro](https://vercel.com/docs/plans/pro-plan) ($20 a month with one deploying seat, plus extra usage) once a portfolio or concept site is used to win work.
- Simple client sites can share Zach's Pro team. Apps, sites holding customer data and clients who want control get their own account.
- **Before the first paying client:** ask Vercel support to confirm that sharing is allowed. Their [terms](https://vercel.com/legal/terms) limit use on behalf of third parties.
- Set a lower spending limit than the default. The default alert [does not pause anything](https://vercel.com/docs/pricing/manage-and-optimize-usage).

## Charging Clients

A starting point, not a fixed rule:

1. A one-time build fee.
2. A care plan from $75 a month: hosting, updates, uptime checks and up to one hour of small edits. Do not list hosting as its own line.
3. The client pays Porkbun for the domain.
