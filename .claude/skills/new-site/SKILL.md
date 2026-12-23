---
name: new-site
description: Starts a new website from the studio by making its own folder and private GitHub repo with the stack and skills already set up. Use in the studio repo when Zach says new site, start a site, new client, or portfolio.
argument-hint: "[site name]"
---

# New Site

Run this in `studio`. The new site is a separate repo next to it, so client work never mixes with the studio.

## 1. Agree on the Basics

Ask only for what is missing, in one message:

- The site's name, which becomes the folder name, such as `oak-hill-golf`
- Who it is for, and the one thing visitors should do
- The look. Read `references/sites.md` and suggest the two or three that suit this business, with the one thing to borrow from each. Pick ones that work together. If none fit, say so and ask for a link.

If it needs logins, saved data or staff tools, say that it is an app, not a website, and stop to discuss scope.

## 2. Create It

From the studio root:

```bash
node .claude/skills/new-site/scripts/new-site.mjs oak-hill-golf
```

It creates `../oak-hill-golf` and refuses to touch a folder that already exists. If this session cannot write outside the studio, say so and ask Zach to open Claude Code on his own computer.

Then, inside the new folder:

1. Write what you learned in step 1 to `brand/brand.md`, including the chosen references: link, style, what to borrow and what to skip. Copy their screenshots to `brand/references/`. Use the headings in the `brand-kit` skill.
2. Run `npm install`, then `npm run build`. Fix any error before going on.
3. Run `git init -b main`, `git add -A`, and commit. Commit `package-lock.json` too.
4. Create the private repo: `gh repo create oak-hill-golf --private --source . --push`. If `gh` is missing or signed out, tell Zach to use GitHub Desktop: Add Local Repository, then Publish Repository with "Keep this code private" checked.

## 3. Hand Off

Give Zach the folder path and repo link, then this next step: open the new folder in Claude Code, accept the trust prompt (it lets the site read the studio), and type `/brand-kit`. Do not start designing from the studio.
