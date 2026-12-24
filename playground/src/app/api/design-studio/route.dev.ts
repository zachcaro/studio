// Lets the Design Studio read and save the real design files.
// The .dev.ts ending keeps this out of the live site. See next.config.ts.
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

import { fontNames, tokens } from "@/design/tokens"

const file = (name: string) => path.join(process.cwd(), name)
const cssFile = file("src/app/globals.css")
const fontFile = file("src/design/fonts.ts")
const looksFile = file("src/design/looks.json")
const optionsFile = file("src/design/options.json")

const blocks = { root: /((?:^|\n):root\s*\{)([^}]*)(\})/, dark: /((?:^|\n)\.dark\s*\{)([^}]*)(\})/ }
type Values = Record<string, string>
type Options = Record<string, { choices: Values; value: string; preview?: boolean }>

const isMap = (value: unknown): value is Values =>
  typeof value === "object" && value !== null && !Array.isArray(value) && Object.values(value).every((item) => typeof item === "string")
const readJson = async (name: string) => JSON.parse(await readFile(name, "utf8"))
const writeJson = (name: string, value: unknown) => writeFile(name, `${JSON.stringify(value, null, 2)}\n`)

function readBlock(css: string, block: keyof typeof blocks) {
  const body = css.match(blocks[block])?.[2] ?? ""
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
}

const readFonts = (code: string) =>
  Object.fromEntries([...code.matchAll(/export const (sans|heading|mono) = (\w+)\(/g)].map(([, role, name]) => [role, name.replaceAll("_", " ")]))

export async function GET() {
  const [css, fonts, looks, options, pkg] = await Promise.all([
    readFile(cssFile, "utf8"),
    readFile(fontFile, "utf8"),
    readJson(looksFile),
    readJson(optionsFile) as Promise<Options>,
    readJson(file("package.json")),
  ])
  return Response.json({
    project: pkg.name,
    saved: {
      root: readBlock(css, "root"),
      dark: readBlock(css, "dark"),
      fonts: readFonts(fonts),
      options: Object.fromEntries(Object.entries(options).map(([id, option]) => [id, option.value])),
    },
    looks,
  })
}

const problem = (message: string, status = 400) => Response.json({ error: message }, { status })

export async function POST(request: Request) {
  // Only this page, on this computer, may change files.
  const host = request.headers.get("host") ?? ""
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) || request.headers.get("origin") !== `http://${host}`) return problem("Save from localhost on this computer.", 403)
  if (!request.headers.get("content-type")?.startsWith("application/json")) return problem("Wrong format.", 415)

  const body = await request.json().catch(() => null)
  const { root = {}, dark = {}, fonts = {}, options = {}, looks } = body ?? {}
  if (!body || !isMap(root) || !isMap(dark) || !isMap(fonts) || !isMap(options)) return problem("Wrong format.")

  let css = await readFile(cssFile, "utf8")
  for (const [block, values] of Object.entries({ root, dark }) as [keyof typeof blocks, Values][]) {
    const current = readBlock(css, block)
    for (const [name, value] of Object.entries(values)) {
      if (!tokens.has(name) || !(name in current)) return problem(`--${name} is not in the ${block === "root" ? ":root" : ".dark"} part of globals.css.`)
      if (!/^[\w.%()/# -]{1,60}$/.test(value)) return problem(`That value will not work for --${name}.`)
      css = css.replace(blocks[block], (_, open: string, inner: string, close: string) =>
        open + inner.replace(new RegExp(`(--${name}:\\s*)[^;]+;`), (_match, start: string) => `${start}${value};`) + close
      )
    }
  }

  let fontCode = await readFile(fontFile, "utf8")
  for (const [role, name] of Object.entries(fonts)) {
    if (!fontNames.includes(name) || !(role in readFonts(fontCode))) return problem("That font cannot be saved from here. Ask Claude to add it.")
    fontCode = fontCode.replace(new RegExp(`(export const ${role} = )\\w+\\(`), (_, start: string) => `${start}${name.replaceAll(" ", "_")}(`)
  }
  if (Object.keys(fonts).length) {
    const used = [...new Set([...fontCode.matchAll(/^(?:export )?const \w+ = (\w+)\(/gm)].map(([, name]) => name))].sort()
    fontCode = fontCode.replace(/import \{[^}]*\} from "next\/font\/google"/, `import { ${used.join(", ")} } from "next/font/google"`)
  }

  const allOptions: Options = await readJson(optionsFile)
  for (const [id, value] of Object.entries(options)) {
    if (!Object.hasOwn(allOptions, id) || !Object.hasOwn(allOptions[id].choices, value)) return problem(`${id} has no choice called ${value}.`)
    allOptions[id].value = value
  }

  if (looks !== undefined) {
    const valid = typeof looks === "object" && looks !== null && !Array.isArray(looks) &&
      Object.values(looks as Record<string, Record<string, unknown>>).every((look) => look && [look.root, look.dark, look.fonts, look.options].every(isMap))
    if (!valid || JSON.stringify(looks).length > 500_000) return problem("Those looks cannot be saved.")
  }

  // Nothing is written until everything above has passed.
  if (Object.keys(root).length || Object.keys(dark).length) await writeFile(cssFile, css)
  if (Object.keys(fonts).length) await writeFile(fontFile, fontCode)
  if (Object.keys(options).length) await writeJson(optionsFile, allOptions)
  if (looks !== undefined) await writeJson(looksFile, looks)
  return Response.json({ ok: true })
}
