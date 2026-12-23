#!/usr/bin/env node
// Makes a new site folder next to the studio. Copies files only; installs nothing.
// Usage: node new-site.mjs oak-hill-golf
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const name = process.argv[2] ?? ""
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 60) {
  console.error("Give the site a name in lowercase letters, numbers and dashes, such as oak-hill-golf")
  process.exit(2)
}

const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const studio = path.resolve(skill, "../../..")
const playground = path.join(studio, "playground")
const site = path.resolve(studio, "..", name)
if (!existsSync(playground)) {
  console.error("Run this from the studio repo. No playground folder was found.")
  process.exit(2)
}
if (existsSync(site)) {
  console.error(`${site} already exists. Nothing was changed.`)
  process.exit(1)
}

mkdirSync(site)
const copy = (from, to = from) => cpSync(path.join(playground, from), path.join(site, to), { recursive: true })

// The tested setup, without the demo pages or the components this site may never use
for (const file of [
  ".gitignore", ".nvmrc", "AGENTS.md", "components.json", "eslint.config.mjs", "next.config.ts", "tsconfig.json",
  "src/app/favicon.ico", "src/app/globals.css", "src/components/ui/button.tsx", "src/lib/utils.ts",
]) copy(file)
cpSync(path.join(studio, ".gitattributes"), path.join(site, ".gitattributes"))

appendFileSync(path.join(site, ".gitignore"), `
# claude and impeccable: keep the design records, skip local and temporary files
.claude/settings.local.json
.claude/skills/impeccable/scripts/bin/
.impeccable/config.local.json
.impeccable/build/
.impeccable/mocks/
.impeccable/review/
`)

// Skills travel with the site. This one stays in the studio.
cpSync(path.join(studio, ".claude"), path.join(site, ".claude"), {
  recursive: true,
  filter: (from) => from !== skill && path.basename(from) !== "settings.local.json",
})

cpSync(path.join(skill, "template"), site, { recursive: true })

// Same versions as the playground, minus packages only its extra components need
const pkg = JSON.parse(readFileSync(path.join(playground, "package.json"), "utf8"))
const keep = ["@base-ui/react", "class-variance-authority", "cn", "lucide-react", "next", "react", "react-dom", "shadcn", "tw-animate-css"]
const lost = keep.filter((dep) => !pkg.dependencies[dep])
if (lost.length) console.warn(`Not in the playground's package.json: ${lost.join(", ")}`)
pkg.name = name
pkg.dependencies = Object.fromEntries(keep.filter((dep) => pkg.dependencies[dep]).map((dep) => [dep, pkg.dependencies[dep]]))
writeFileSync(path.join(site, "package.json"), `${JSON.stringify(pkg, null, 2)}\n`)

const title = name.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")
for (const file of ["CLAUDE.md", "README.md", "src/lib/site.ts"]) {
  const target = path.join(site, file)
  writeFileSync(target, readFileSync(target, "utf8").replaceAll("{{SITE_NAME}}", title))
}

// Lets Claude open the studio's references and glossaries from the new site
const studioPath = `../${path.basename(studio)}`
const claudeFile = path.join(site, "CLAUDE.md")
writeFileSync(claudeFile, readFileSync(claudeFile, "utf8").replaceAll("{{STUDIO_PATH}}", studioPath))
const settingsFile = path.join(site, ".claude/settings.json")
const settings = existsSync(settingsFile) ? JSON.parse(readFileSync(settingsFile, "utf8")) : {}
settings.permissions ??= {}
settings.permissions.additionalDirectories = [...new Set([...(settings.permissions.additionalDirectories ?? []), studioPath])]
writeFileSync(settingsFile, `${JSON.stringify(settings, null, 2)}\n`)

console.log(`Created ${site}`)
