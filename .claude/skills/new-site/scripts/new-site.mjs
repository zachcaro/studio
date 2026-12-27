#!/usr/bin/env node
// Makes a new site in the projects folder next to the studio. Copies files only; installs nothing.
// Usage: node new-site.mjs oak-hill-golf            make it
//        node new-site.mjs oak-hill-golf --update   give an existing site the newest skills and Design Studio
import { execFileSync } from "node:child_process"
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
const site = path.resolve(studio, "../projects", name)
if (!existsSync(playground)) {
  console.error("Run this from the studio repo. No playground folder was found.")
  process.exit(2)
}

const copy = (from, to = from) => cpSync(path.join(playground, from), path.join(site, to), { recursive: true })
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"))
const writeJson = (file, value) => writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
const check = "node .claude/skills/verify/scripts/check.mjs"

// Skills and agents travel with the site. This skill stays in the studio.
const copySkills = () =>
  cpSync(path.join(studio, ".claude"), path.join(site, ".claude"), {
    recursive: true,
    filter: (from) => from !== skill && !/^settings(\.local)?\.json$/.test(path.basename(from)),
  })

if (process.argv.includes("--update")) {
  if (!existsSync(path.join(site, "package.json"))) {
    console.error(`No site at ${site}`)
    process.exit(1)
  }
  let changes
  try {
    changes = execFileSync("git", ["status", "--porcelain"], { cwd: site, encoding: "utf8" })
  } catch {
    changes = "unknown"
  }
  if (changes) {
    console.error("Commit the site's changes first, so this update is easy to undo. Nothing was changed.")
    process.exit(1)
  }
  copySkills()
  // The site keeps its own colors, fonts, components, controls, options and looks.
  // The newest panel needs controls that sites made before December 24, 2026 do not have.
  const current = readFileSync(path.join(site, "src/design/tokens.ts"), "utf8").includes("componentGroups")
  if (current) {
    for (const file of ["design-studio.tsx", "studio", "use-design.ts"]) copy(`src/design/${file}`)
    copy("src/app/api/design-studio/route.dev.ts")
  } else console.log("Kept this site's older Design Studio, because the newest one needs the newest components. Everything else was updated.")
  const pkg = readJson(path.join(site, "package.json"))
  pkg.scripts = { ...pkg.scripts, check }
  writeJson(path.join(site, "package.json"), pkg)
  console.log(`Updated ${site}. Review the changes, run npm run check, then commit.`)
  process.exit(0)
}

if (existsSync(site)) {
  console.error(`${site} already exists. Nothing was changed.`)
  process.exit(1)
}

mkdirSync(site, { recursive: true })

// The tested setup, without the playground's own pages and its extra libraries
for (const file of [
  ".gitignore", ".nvmrc", "AGENTS.md", "components.json", "eslint.config.mjs", "next.config.ts", "tsconfig.json",
  "src/app/favicon.ico", "src/app/globals.css", "src/lib",
  "src/app/api/design-studio/route.dev.ts", "src/design",
  // Every shadcn component, and the page that shows them while you work
  "src/components/ui", "src/hooks",
  "src/app/components/demos.tsx", "src/app/components/more-demos.tsx", "src/app/components/parts.tsx",
]) copy(file)
copy("src/app/components/page.tsx", "src/app/components/page.dev.tsx")
for (const file of ["looks.json", "options.json"]) writeJson(path.join(site, "src/design", file), {})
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

copySkills()
cpSync(path.join(skill, "template"), site, { recursive: true })

// Same versions as the playground, minus the packages behind its Extras page
const pkg = readJson(path.join(playground, "package.json"))
const extras = ["@types/geojson", "@xyflow/react", "maplibre-gl", "motion"]
pkg.name = name
pkg.scripts = { ...pkg.scripts, check }
for (const list of [pkg.dependencies, pkg.devDependencies]) for (const dep of extras) delete list[dep]
writeJson(path.join(site, "package.json"), pkg)
// The tested versions, so a new site does not pull releases nobody has tried
copy("package-lock.json")

const title = name.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")
for (const file of ["CLAUDE.md", "README.md", "src/lib/site.ts", "docs/plan.md", "docs/launch.md"]) {
  const target = path.join(site, file)
  writeFileSync(target, readFileSync(target, "utf8").replaceAll("{{SITE_NAME}}", title))
}

// Lets Claude open the studio's references and glossaries from the new site
const studioPath = path.relative(site, studio).replaceAll("\\", "/")
const claudeFile = path.join(site, "CLAUDE.md")
writeFileSync(claudeFile, readFileSync(claudeFile, "utf8").replaceAll("{{STUDIO_PATH}}", studioPath))
// The studio's safety rules come along: no reading secrets files, and ask before installing components
const { permissions } = readJson(path.join(studio, ".claude/settings.json"))
writeJson(path.join(site, ".claude/settings.json"), { permissions: { ...permissions, additionalDirectories: [studioPath] } })

console.log(`Created ${site}`)
