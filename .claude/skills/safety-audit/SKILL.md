---
name: safety-audit
description: Audits a website for legal risk (privacy policy, cookies, accessibility, reviews, refunds, image rights) and security risk (leaked keys, admin routes, logins, forms, outdated packages), then fixes what it can. Use before launch, after adding a form, login, payment, chat, map or tracking script, and when the user mentions privacy, cookies, terms, lawsuits, hacking or a security audit.
argument-hint: "[legal | security | both]"
---

# Safety Audit

Find real problems, prove them, fix the clear ones and say what a person must decide. With no argument, do both. This lowers risk. It never makes a site "compliant", "lawsuit-proof" or "unhackable", so do not say that.

Only test sites and accounts Zach owns or has written permission to test. Do not attack a live site.

## 1. Know the Site

Read the code first, then ask only what it cannot tell you:

- Who owns the business, where, and is it city- or county-run?
- Where are its customers? Any in the UK or EU? Any children?
- Does it take payments, memberships, deposits, logins or uploads?

Write a short **data list**: each thing collected, where it goes, who can see it, how long it is kept. Include forms, email, analytics, maps, video, chat, fonts and booking tools. The privacy policy and half of this audit come from it. Keep it in the Data Collected table in `docs/launch.md` if the site has one.

## 2. Run the Checker

From the site's root, after `npm run build` and with `npm start` running:

```bash
node .claude/skills/safety-audit/scripts/check-safety.mjs http://localhost:3000
npm audit --omit=dev
```

It looks for committed secrets, risky code, trackers, pre-ticked boxes, a missing privacy link and weak headers. It never prints a secret. It cannot judge permissions, wording or scripts that load later, so a clean result is only the start.

## 3. Check by Hand

- **Security:** follow `security.md`
- **Legal:** follow `legal.md`

Skip parts that do not apply and say why. Check current official sources before relying on a law, date or amount.

For new code on a branch, Claude Code's own `/security-review` is a useful second look. It only reads changes, so it does not replace this audit.

## 4. Report, Then Fix

Give one table, worst first:

| Risk | Problem | Proof | Fix | Who |
|---|---|---|---|---|

- **High:** can leak data, take over the site or break a clear rule. Blocks launch.
- **Medium:** fix before launch unless Zach accepts it.
- **Low:** tidy up later.

Proof is a file and line, a request or a page. Drop guesses, or label them as questions. Who is Claude, Zach, the client or a lawyer.

Fix the Claude rows in the source, then rerun the checks. Never put a found secret in the report. Say which file, and that it must be rotated.

End with what was not checked and one next step.

## Run It Again

After any new form, script, login or payment, after a Next.js security release, and at least once a year.
