---
name: new-site
description: Starts a new website from the studio by making its own folder and private GitHub repo with the stack and skills already set up. Use in the studio repo when Zach says new site, start a site, new client, or portfolio.
argument-hint: "[site name]"
---

# New Site

Run this in `studio`. The new site is a separate repo in the `projects` folder next to it, so client work never mixes with the studio.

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

It creates `../projects/oak-hill-golf`, with the Design Studio and every check built in, and refuses to touch a folder that already exists. If this session cannot write outside the studio, say so and ask Zach to open Claude Code on his own computer.

Then, inside the new folder:

1. Write what you learned in step 1 to `brand/brand.md`, including the chosen references: link, style, what to borrow and what to skip. Put their screenshots in `brand/references/`, with one block each in `brand/references/notes.md`. Use the headings in the `brand-kit` skill.
2. Draft `docs/plan.md` from what you know. Leave unknowns blank and list them for Zach. For a client, the plan needs their written approval before pages are built. For Zach's own or concept sites, his yes is enough.
3. Run `npm install`, then `npm run build`. Fix any error before going on.
4. Run `git init -b main`, `git add -A`, and commit. Commit `package-lock.json` too.
5. Create the private repo: `gh repo create oak-hill-golf --private --source . --push`. If `gh` is missing or signed out, tell Zach to use GitHub Desktop: Add Local Repository, then Publish Repository with "Keep this code private" checked.
6. Turn on security alerts and fix requests for the new repo. From the site folder:

```bash
gh api -X PUT "repos/{owner}/{repo}/vulnerability-alerts"
gh api -X PUT "repos/{owner}/{repo}/automated-security-fixes"
```

If that fails, tell Zach to turn on both Dependabot settings in the repo's security settings on GitHub.

## 3. Hand Off

Give Zach the folder path and repo link, then this next step: open the new folder in Claude Code, accept the trust prompt (it lets the site read the studio), and type `/brand-kit`. Do not start designing from the studio.

## Update an Older Site

Skills and the Design Studio are copied, so older sites do not change by themselves. When Zach asks to update one:

```bash
node .claude/skills/new-site/scripts/new-site.mjs oak-hill-golf --update
```

It stops if the site has uncommitted work, and leaves the site's own colors, fonts, controls and options alone. It does not touch the components either, since the site may have changed them. Then run `npm run check` in the site, show Zach what changed, and commit.
