import { useSyncExternalStore } from "react"

import { options, tryOptions } from "../use-design"

export type Values = Record<string, string>
export type Design = { root: Values; dark: Values; fonts: Values; options: Values }
export type Part = keyof Design
type State = {
  ready: boolean
  problem: string
  project: string
  saved: Design
  draft: Design
  looks: Record<string, Design>
  past: { draft: Design; key: string }[]
  dark: boolean
  open: boolean
  side: "left" | "right"
  message: string
}

const parts: Part[] = ["root", "dark", "fonts", "options"]
const empty = (): Design => ({ root: {}, dark: {}, fonts: {}, options: {} })
const isPreview = (id: string) => Boolean(options[id]?.preview)

const start: State = {
  ready: false,
  problem: "",
  project: "",
  saved: empty(),
  draft: empty(),
  looks: {},
  past: [],
  dark: false,
  open: false,
  side: "left",
  message: "",
}

// Saving makes Next.js reload this file. Keeping these on the window means the panel stays as it was.
type Kept = { state: State; listeners: Set<() => void>; sheet?: CSSStyleSheet }
const kept = ((globalThis as { designStudio?: Kept }).designStudio ??= { state: start, listeners: new Set() })
const { listeners } = kept
const set = (next: Partial<State>) => {
  kept.state = { ...kept.state, ...next }
  listeners.forEach((listener) => listener())
}
export const useStudio = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    () => kept.state,
    () => kept.state
  )

// The preview is a separate sheet that exists only in this browser tab.
// Saving writes the values into the real files, then empties the sheet.
const rule = (selector: string, values: Values) =>
  `${selector}{${Object.entries(values).map(([name, value]) => `--${name}:${value};`).join("")}}`

function show({ root, dark, fonts, options: choices }: Design) {
  if (!kept.sheet) {
    kept.sheet = new CSSStyleSheet()
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, kept.sheet]
  }
  const faces: Values = {}
  if (fonts.sans) faces["font-sans"] = `"${fonts.sans}", sans-serif`
  if (fonts.heading) faces["font-display"] = `"${fonts.heading}", sans-serif`
  if (fonts.mono) faces["font-mono"] = `"${fonts.mono}", monospace`
  // A value that .dark also sets belongs to light mode only.
  const lightOnly = Object.fromEntries(Object.entries(root).filter(([name]) => name in kept.state.saved.dark))
  const both = Object.fromEntries(Object.entries(root).filter(([name]) => !(name in kept.state.saved.dark)))
  // On a wide screen the page moves over, so the panel never covers it.
  const room = kept.state.open ? `@media(min-width:64rem){body{padding-${kept.state.side}:24rem}}` : ""
  kept.sheet.replaceSync([rule(":root", { ...both, ...faces }), rule(":root:not(.dark)", lightOnly), rule(":root.dark", dark), room].join("\n"))

  for (const name of Object.values(fonts)) {
    const id = `studio-font-${name.replaceAll(" ", "-")}`
    if (document.getElementById(id)) continue
    const link = Object.assign(document.createElement("link"), {
      id,
      rel: "stylesheet",
      href: `https://fonts.googleapis.com/css2?family=${name.replaceAll(" ", "+")}:wght@400..700&display=swap`,
    })
    document.head.append(link)
  }
  tryOptions(choices)
}

/** Keeps only what differs from the saved files. */
const changesOnly = (design: Design, saved: Design) =>
  Object.fromEntries(
    parts.map((part) => [part, Object.fromEntries(Object.entries(design[part]).filter(([name, value]) => name in saved[part] && saved[part][name] !== value))])
  ) as Design

const draftKey = () => `design-studio:${kept.state.project}`
function setDraft(draft: Design, extra: Partial<State> = {}) {
  set({ draft, message: "", ...extra })
  show(draft)
  localStorage.setItem(draftKey(), JSON.stringify(draft))
}

const remember = (key: string) => {
  const last = kept.state.past.at(-1)
  return last?.key === key ? kept.state.past : [...kept.state.past, { draft: kept.state.draft, key }].slice(-100)
}

export const countChanges = (draft: Design) =>
  parts.reduce((sum, part) => sum + Object.keys(draft[part]).filter((name) => part !== "options" || !isPreview(name)).length, 0)
export const read = (current: State, part: Part, name: string) => current.draft[part][name] ?? current.saved[part][name]

let loading = false
export async function load() {
  if (loading) return
  loading = true
  try {
    const response = await fetch("/api/design-studio", { cache: "no-store" })
    if (!response.ok) throw new Error()
    const { project, saved, looks } = await response.json()
    const first = !kept.state.ready
    set({ ready: true, problem: "", project, saved, looks })
    let draft = kept.state.draft
    if (first) {
      try {
        draft = { ...empty(), ...JSON.parse(localStorage.getItem(draftKey()) ?? "{}") }
      } catch {
        draft = empty()
      }
      const ui = localStorage.getItem("design-studio-panel")
      set({ dark: document.documentElement.classList.contains("dark"), open: ui !== "closed" && ui !== null, side: ui === "right" ? "right" : "left" })
    }
    draft = changesOnly(draft, saved)
    set({ draft })
    show(draft)
  } catch {
    set({ problem: "The Design Studio could not read your design files. Check that npm run dev is running." })
  } finally {
    loading = false
  }
}

export function change(part: Part, name: string, value: string) {
  const past = remember(`${part}:${name}`)
  setDraft(changesOnly({ ...kept.state.draft, [part]: { ...kept.state.draft[part], [name]: value } }, kept.state.saved), { past })
}

export function undo() {
  const last = kept.state.past.at(-1)
  if (last) setDraft(changesOnly(last.draft, kept.state.saved), { past: kept.state.past.slice(0, -1) })
}

export const reset = () => setDraft(empty(), { past: remember("reset") })

export function setDark(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark)
  set({ dark })
}

export function setPanel(open: boolean, side = kept.state.side) {
  set({ open, side })
  show(kept.state.draft)
  localStorage.setItem("design-studio-panel", open ? side : "closed")
}

async function send(body: object) {
  const response = await fetch("/api/design-studio", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => null)
  if (response?.ok) return true
  const answer = await response?.json().catch(() => null)
  set({ message: answer?.error ?? "Nothing was saved. Check that npm run dev is running." })
  return false
}

export async function save() {
  const { draft } = kept.state
  const lasting = Object.fromEntries(Object.entries(draft.options).filter(([id]) => !isPreview(id)))
  if (!(await send({ ...draft, options: lasting }))) return
  const saved = Object.fromEntries(parts.map((part) => [part, { ...kept.state.saved[part], ...(part === "options" ? lasting : draft[part]) }])) as Design
  set({ saved, past: [], message: "Saved to your code" })
  // Keep the preview up until the page has picked up the new files.
  setTimeout(() => setDraft(changesOnly(kept.state.draft, kept.state.saved), { message: kept.state.message }), 1500)
}

export async function saveLook(name: string) {
  const look = Object.fromEntries(
    parts.map((part) => [part, Object.fromEntries(Object.entries({ ...kept.state.saved[part], ...kept.state.draft[part] }).filter(([id]) => part !== "options" || !isPreview(id)))])
  )
  const looks = { ...kept.state.looks, [name]: look as Design }
  if (await send({ looks })) set({ looks, message: `Kept as ${name}` })
}

export const applyLook = (name: string) => setDraft(changesOnly(kept.state.looks[name], kept.state.saved), { past: remember(`look:${name}`) })

export async function deleteLook(name: string) {
  const looks = Object.fromEntries(Object.entries(kept.state.looks).filter(([key]) => key !== name))
  if (await send({ looks })) set({ looks })
}

/** The saved look that matches what is on screen, if any. */
export const currentLook = (current: State) =>
  Object.keys(current.looks).find((name) =>
    parts.every((part) =>
      Object.entries(current.looks[name][part]).every(([id, value]) => !(id in current.saved[part]) || read(current, part, id) === value)
    )
  )

// After a reload, hand the choices being tried to the fresh copy of use-design.
if (kept.state.ready) show(kept.state.draft)
