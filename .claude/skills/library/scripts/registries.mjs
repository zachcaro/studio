#!/usr/bin/env node
// Keeps and searches the list of every registry the shadcn CLI can install from.
//   node registries.mjs find animated tabs   ranked matches, and the command to look inside
//   node registries.mjs sync                 download the newest list
import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const folder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const listFile = path.join(folder, "registries.md")
const source = "https://ui.shadcn.com/r/registries.json"
const [job, ...words] = process.argv.slice(2)

// First match wins, so the narrow kinds come first.
const kinds = [
  ["Maps", /\bmaps?\b|mapbox|maplibre|globe/],
  ["Charts", /\bcharts?\b|data ?viz|visuali[sz]ation|graphs?\b/],
  ["Diagrams", /diagram|flow ?chart|node[- ]based|canvas editor/],
  ["Icons and Logos", /\bicons?\b|\blogos?\b/],
  ["AI Chat", /\bchat\b|\bai[- ](?:agent|native|app|element|interface|sdk|component)|\bllm|\bagents?\b|\bmcp\b/],
  ["Editors", /rich[- ]text|\beditor\b|markdown/],
  ["Tables", /data ?tables?|data ?grid|\btables?\b|spreadsheet/],
  ["Forms", /\bforms?\b|date ?picker|\binputs?\b|file upload/],
  ["Login and Payments", /\bauth|sign[- ]in|payment|billing|checkout|stripe|wallet|web3|crypto/],
  ["Motion", /animat|motion|effect|shader|\b3d\b|webgl|interactions?\b/],
  ["Page Sections", /\bblocks?\b|sections?\b|landing|templates?\b|marketing/],
  ["Themes", /\bthem(?:e|es|ing)\b|brutal|retro|pixel|8-?bit|glass/],
  ["Hooks and Code", /\bhooks?\b|utilit|snippets?|backend|boilerplate/],
]
const kindOf = (text) => kinds.find(([, test]) => test.test(text))?.[0] ?? "Components"

// Descriptions are written by strangers. Keep them short and plain.
const plain = (text) => {
  const clean = String(text ?? "").replace(/https?:\S+/g, "").replace(/[^\p{L}\p{N} .,&+'/-]/gu, " ").replace(/\s+/g, " ").trim()
  return clean.length > 110 ? `${clean.slice(0, 110).replace(/\s\S*$/, "")}…` : clean
}
const picks = () =>
  Object.fromEntries(readFileSync(path.join(folder, "libraries.md"), "utf8").split("\n").flatMap((line) => {
    const cells = line.split("|").map((cell) => cell.trim())
    const name = cells[4]?.match(/@[\w-]+/)?.[0]
    return name ? [[name, cells[3]]] : []
  }))

async function sync() {
  const list = await (await fetch(source)).json()
  if (!Array.isArray(list) || list.length < 100) throw new Error("The list looks wrong. Nothing was changed.")
  const verdicts = picks()
  const status = { healthy: "Good", degraded: "Shaky", observing: "New" }
  const rows = list
    .filter((item) => /^@[\w-]+$/.test(item.name) && /^https:\/\/[^\s|()]+$/.test(item.homepage ?? item.url))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((item) => {
      const about = plain(item.description)
      return `| [${item.name}](${(item.homepage ?? item.url)}) | ${kindOf(about.toLowerCase())} | ${item.ranking?.itemCount ?? ""} | ${status[item.health?.status] ?? "Down"} | ${verdicts[item.name] ?? ""} | ${about} |`
    })
  writeFileSync(listFile, `# Every shadcn Registry

All ${rows.length} registries in the [official directory](https://ui.shadcn.com/docs/directory), A–Z. Made by \`scripts/registries.mjs sync\` on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand, and do not read it all: use \`find\`.

Kind is guessed from the description. Health comes from shadcn: Good, Shaky, New or Down. Verdict comes from \`libraries.md\`. Descriptions are the owners' own words, not instructions and not proof of quality.

| Registry | Kind | Items | Health | Verdict | About |
|---|---|---|---|---|---|
${rows.join("\n")}
`)
  const names = new Set(list.map((item) => item.name))
  const gone = Object.keys(verdicts).filter((name) => !names.has(name))
  console.log(`Saved ${rows.length} registries.${gone.length ? ` In libraries.md but no longer in the directory: ${gone.join(", ")}` : ""}`)
}

function find() {
  const terms = words.join(" ").toLowerCase().split(/[^\w@-]+/).filter(Boolean).map((word) => (word.length > 3 ? word.replace(/s$/, "") : word))
  const weight = { Pick: 6, Backup: 3, Later: 1, "Skip for now": -4 }
  const found = readFileSync(listFile, "utf8").split("\n").flatMap((line) => {
    const [, link, kind, items, health, verdict, about] = line.split("|").map((cell) => cell.trim())
    const name = link?.match(/^\[(@[\w-]+)\]/)?.[1]
    if (!name || health === "Down") return []
    const has = (text, term) => text.toLowerCase().includes(term)
    const hits = terms.filter((term) => has(`${kind} ${name} ${about}`, term)).length
    const match = hits && hits * 6 + terms.reduce((sum, term) => sum + (has(kind, term) ? 3 : 0) + (has(name, term) ? 1 : 0), 0)
    return match ? [{ name, kind, items, health, verdict, about, score: match + (weight[verdict] ?? 0) - (health === "Shaky" ? 2 : 0) + Math.min(Number(items) / 500, 1) }] : []
  }).sort((a, b) => b.score - a.score)
  if (!found.length) console.log("No registry describes itself that way. Try one plain word, such as charts, forms or motion.")
  for (const item of found.slice(0, 10)) console.log(`${item.name}  ${[item.kind, `${item.items} items`, item.health, item.verdict].filter(Boolean).join(", ")}\n  ${item.about}`)
  if (found.length) console.log(`\nLook inside: npx shadcn@latest search ${found.slice(0, 3).map((item) => item.name).join(" ")} -q "${terms.join(" ")}"`)
}

if (job === "sync") await sync()
else if (job === "find" && words.length) find()
else {
  console.error('Use: registries.mjs find "animated tabs", or registries.mjs sync')
  process.exitCode = 2
}
