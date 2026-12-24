#!/usr/bin/env node
// Runs every automatic check on a site, in one go. Usage, from the site's root:
//   npm run check             while building
//   npm run check -- --launch before going live, when unfinished choices also fail
// The studio's playground adds --code-only, because it is never published.
import { spawn, spawnSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { createServer } from "node:net"
import path from "node:path"
import { fileURLToPath } from "node:url"

const launch = process.argv.includes("--launch")
const codeOnly = process.argv.includes("--code-only")
const skills = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const next = "node_modules/next/dist/bin/next"
if (!existsSync(next)) {
  console.error("Run this from the site's root, after npm install.")
  process.exit(2)
}

const failed = []
const env = { ...process.env }
delete env.NODE_ENV
const report = (name, ok, output = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`)
  if (output.trim()) console.log(output.trim().replace(/^/gm, "      "))
  if (!ok) failed.push(name)
}
const run = (args) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, args, { encoding: "utf8", env, maxBuffer: 1e8 })
  return { ok: status === 0, output: `${stdout}\n${stderr}` }
}

// 1. The house rules, read from the code
const rules = []
const read = (file) => (existsSync(file) ? readFileSync(file, "utf8") : "")
const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((item) => (item.isDirectory() ? walk(`${folder}/${item.name}`) : `${folder}/${item.name}`))
for (const file of walk("src").filter((name) => /\.(css|tsx?)$/.test(name) && !/^src\/(components\/ui|design)\//.test(name))) {
  const code = read(file).replace(/\/\*[\s\S]*?\*\//g, "")
  if (/!important/.test(code)) rules.push(["FAIL", `${file}: uses !important. Change the style where it is defined`])
  if (!file.endsWith(".tsx")) continue
  if (/(?<!href=)["'[]#([\da-f]{3}|[\da-f]{6}|[\da-f]{8})["'\]]/i.test(code)) rules.push(["WARN", `${file}: a color outside globals.css. The Design Studio cannot reach it`])
  if (/<h[1-4]\b[^>]*\btext-(xl|\dxl)\b/.test(code)) rules.push(["WARN", `${file}: a heading with its own size. Use heading-1 to heading-4`])
}
const unfinished = launch ? "FAIL" : "WARN"
for (const [id, option] of codeOnly ? [] : Object.entries(JSON.parse(read("src/design/options.json") || "{}"))) {
  rules.push([unfinished, option.preview ? `Preview option "${id}" is still here. Remove it before launch` : `Design option "${id}" is undecided. Keep one version and delete the rest`])
}
if (/https:\/\/example\.com/.test(read("src/lib/site.ts"))) rules.push([unfinished, "src/lib/site.ts still has the example address"])
if (/Replace this with/.test(read("src/lib/site.ts"))) rules.push([unfinished, "src/lib/site.ts still has the example description"])
// When a file last changed: its commit, or its save time if it has changed since
const changed = (file) => {
  const git = (...args) => spawnSync("git", [...args, "--", file], { encoding: "utf8" })
  const saved = Number(git("log", "-1", "--format=%ct").stdout)
  return saved && !git("status", "--porcelain").stdout.trim() ? saved : statSync(file).mtimeMs / 1000
}
if (existsSync("DESIGN.md") && ["src/app/globals.css", "src/design/fonts.ts"].some((file) => existsSync(file) && changed(file) > changed("DESIGN.md") + 60)) {
  rules.push(["WARN", "DESIGN.md is older than the colors or fonts. Run /impeccable document to refresh it"])
}
report("House rules", !rules.some(([level]) => level === "FAIL"), rules.map((rule) => rule.join("  ")).join("\n"))

// 2. The code
const lint = run(["node_modules/eslint/bin/eslint.js", "src"])
report("Lint", lint.ok, lint.ok ? "" : lint.output)
const build = run([next, "build"])
report("Build and types", build.ok, build.ok ? "" : build.output)

// 3. The finished site, running on a spare port
if (build.ok && !codeOnly) {
  const port = await new Promise((done) => {
    const probe = createServer().listen(0, () => {
      const { port } = probe.address()
      probe.close(() => done(port))
    })
  })
  const address = `http://localhost:${port}`
  const server = spawn(process.execPath, [next, "start", "-p", String(port)], { env, stdio: "ignore" })
  try {
    let up = false
    for (let tries = 0; tries < 60 && !up; tries += 1) {
      up = await fetch(address).then(() => true, () => false)
      if (!up) await new Promise((done) => setTimeout(done, 500))
    }
    if (!up) report("Start the finished site", false)
    else {
      const site = run([`${skills}/deploy/scripts/check-site.mjs`, address])
      report("SEO, GEO and links", site.ok, site.output)
      const safety = run([`${skills}/safety-audit/scripts/check-safety.mjs`, address])
      report("Security and privacy", safety.ok, safety.output)
    }
  } finally {
    server.kill()
  }
}

// 4. Known holes in installed packages. One fixed command, so using the shell is safe.
const audit = spawnSync("npm audit --omit=dev --json", { shell: true, encoding: "utf8", maxBuffer: 1e8 })
let found
try {
  found = JSON.parse(audit.stdout).metadata.vulnerabilities
} catch {}
if (!found) console.log("SKIP  Package security: could not reach npm")
else {
  const count = found.high + found.critical
  report("Package security", count === 0, count ? `${count} serious problem(s). Run npm audit` : found.total ? `${found.total} minor problem(s). Run npm audit` : "")
}

console.log(failed.length ? `\nNot ready. Fix: ${failed.join(", ")}.` : "\nAutomatic checks passed. Accessibility, legal wording and looks still need a person.")
process.exitCode = failed.length ? 1 : 0
