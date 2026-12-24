"use client"

import { useEffect, useId, useState } from "react"
import { CrosshairIcon, MoonIcon, PaletteIcon, PanelLeftIcon, PanelRightIcon, SunIcon, Trash2Icon, UndoIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

import { colorGroups, componentGroups, fontGroups, fontNames, fontRoles, layoutGroups, tokens, typeGroups } from "../tokens"
import type { ColorToken, FontRole, Group, NumberToken, Token } from "../tokens"
import { options } from "../use-design"
import { contrast, fitsScreen, formatColor, parseColor, toHex, type Oklch } from "./color"
import { findControls } from "./find"
import {
  applyLook,
  change,
  countChanges,
  currentLook,
  deleteLook,
  load,
  read,
  reset,
  save,
  saveLook,
  setDark,
  setPanel,
  undo,
  useStudio,
} from "./store"

const tabs = ["Colors", "Type", "Layout", "Components", "Options"] as const
// The panel keeps its own sizes, so a bold choice on the site never makes the controls hard to use.
const steady = {
  "--spacing": "0.25rem", "--radius": "0.625rem", "--text-sm": "0.875rem", "--text-xs": "0.75rem", "--line-width": "1px", "--focus-width": "3px",
  "--button-radius": "0.625rem", "--field-radius": "0.625rem", "--menu-radius": "0.625rem", "--track-radius": "1rem",
  "--button-scale": 1, "--button-pad": 1, "--button-weight": 500, "--field-scale": 1, "--icon-line": 2, "--weight-medium": 500,
  letterSpacing: 0, fontWeight: 400,
} as React.CSSProperties

type Found = { label: string; names: string[] }

export function Panel() {
  const studio = useStudio()
  const [tab, setTab] = useState<(typeof tabs)[number]>("Colors")
  const [picking, setPicking] = useState(false)
  const [found, setFound] = useState<Found | null>(null)
  const { open, side, dark, draft, past, message, problem, ready } = studio
  const changes = countChanges(draft)

  useEffect(() => {
    void load()
    const refresh = () => void load()
    window.addEventListener("focus", refresh)
    return () => window.removeEventListener("focus", refresh)
  }, [])

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.altKey && event.code === "KeyD") {
        event.preventDefault()
        setPanel(!open)
      }
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [open])

  useEffect(() => {
    if (!picking) return
    let last: HTMLElement | null = null
    const clear = () => last?.style.removeProperty("outline")
    const target = (event: Event) => {
      const element = event.target instanceof HTMLElement ? event.target : (event.target as Element | null)?.closest<HTMLElement>("*:not(svg, svg *)")
      return element?.closest("[data-design-studio]") ? null : (element ?? null)
    }
    const hover = (event: Event) => {
      clear()
      last = target(event)
      last?.style.setProperty("outline", "2px solid #2563eb")
    }
    const stop = (event: Event) => {
      if (!target(event)) return
      event.preventDefault()
      event.stopPropagation()
    }
    const pick = (event: Event) => {
      const element = target(event)
      if (!element) return
      stop(event)
      const words = element.textContent?.trim().replace(/\s+/g, " ") ?? ""
      setFound({ label: (words.length > 32 ? `${words.slice(0, 32).trim()}…` : words) || element.tagName.toLowerCase(), names: findControls(element) })
      setPicking(false)
    }
    const cancel = (event: KeyboardEvent) => event.key === "Escape" && setPicking(false)
    document.addEventListener("pointerover", hover, true)
    document.addEventListener("pointerdown", stop, true)
    document.addEventListener("click", pick, true)
    document.addEventListener("keydown", cancel)
    return () => {
      clear()
      document.removeEventListener("pointerover", hover, true)
      document.removeEventListener("pointerdown", stop, true)
      document.removeEventListener("click", pick, true)
      document.removeEventListener("keydown", cancel)
    }
  }, [picking])

  if (!open)
    return (
      <Button data-design-studio className="fixed bottom-4 left-4 z-50 shadow-lg" onClick={() => setPanel(true)} title="Alt + D">
        <PaletteIcon /> Design Studio
      </Button>
    )

  return (
    <aside
      data-design-studio
      aria-label="Design Studio"
      style={steady}
      className={`fixed inset-y-2 z-50 flex w-92 max-w-[calc(100vw-1rem)] flex-col overflow-hidden rounded-xl border bg-popover text-sm text-popover-foreground shadow-xl ${side === "right" ? "right-2" : "left-2"}`}
    >
      <header className="flex shrink-0 items-center gap-1 border-b py-2 pr-2 pl-4">
        <strong className="mr-auto font-heading font-semibold">Design Studio</strong>
        <Button size="icon-sm" variant={picking ? "default" : "ghost"} aria-pressed={picking} aria-label="Pick Something on the Page" title="Pick Something on the Page" onClick={() => setPicking(!picking)}>
          <CrosshairIcon />
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label={dark ? "Show Light Mode" : "Show Dark Mode"} title={dark ? "Show Light Mode" : "Show Dark Mode"} onClick={() => setDark(!dark)}>
          {dark ? <SunIcon /> : <MoonIcon />}
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="Move to Other Side" title="Move to Other Side" onClick={() => setPanel(true, side === "right" ? "left" : "right")}>
          {side === "right" ? <PanelLeftIcon /> : <PanelRightIcon />}
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="Close" title="Close (Alt + D)" onClick={() => setPanel(false)}>
          <XIcon />
        </Button>
      </header>

      <nav aria-label="Design Studio Sections" className="flex shrink-0 gap-1 border-b p-2">
        {tabs.map((name) => (
          <Button
            key={name}
            size="sm"
            className="flex-auto px-2"
            variant={!found && tab === name ? "secondary" : "ghost"}
            aria-pressed={!found && tab === name}
            onClick={() => {
              setFound(null)
              setTab(name)
            }}
          >
            {name}
          </Button>
        ))}
      </nav>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
        {problem && <p className="mt-4 text-destructive">{problem}</p>}
        {picking && <p className="mt-4 text-muted-foreground">Click anything on the page to see what controls it. Press Escape to stop.</p>}
        {ready && !picking && found && <FoundControls found={found} />}
        {ready && !picking && !found && (
          <>
            {tab === "Colors" && (
              <>
                <p className="mt-4 text-muted-foreground">
                  Editing <strong className="font-medium text-popover-foreground">{dark ? "Dark" : "Light"} Mode</strong>. Use the {dark ? "sun" : "moon"} to switch.
                </p>
                <Groups groups={colorGroups} />
              </>
            )}
            {tab === "Type" && (
              <>
                <section className="mt-5 grid gap-3">
                  {(Object.keys(fontRoles) as FontRole[]).map((role) => (
                    <FontControl key={role} role={role} />
                  ))}
                </section>
                <Groups groups={typeGroups} />
              </>
            )}
            {tab === "Layout" && <Groups groups={layoutGroups} />}
            {tab === "Components" && (
              <>
                <p className="mt-4 text-muted-foreground">These multiply your Layout settings, so everything still moves together. A Corners value of 1 matches Border Radius.</p>
                <Groups groups={componentGroups} />
              </>
            )}
            {tab === "Options" && <OptionsTab />}
          </>
        )}
      </div>

      <footer className="shrink-0 border-t p-2">
        <p role="status" className="px-2 pb-2 text-muted-foreground">
          {message || (changes ? `${changes} unsaved ${changes === 1 ? "change" : "changes"}` : "Matches your code")}
        </p>
        <div className="flex gap-2">
          <Button size="icon" variant="outline" aria-label="Undo" title="Undo" disabled={!past.length} onClick={undo}>
            <UndoIcon />
          </Button>
          <Button variant="outline" disabled={!changes} onClick={reset}>
            Reset
          </Button>
          <Button className="flex-1" disabled={!changes} onClick={() => void save()}>
            Save to Code
          </Button>
        </div>
      </footer>
    </aside>
  )
}

function Groups({ groups }: { groups: Group[] }) {
  return groups.map((group) => (
    <section key={group.title} className="mt-6">
      <h3 className="font-medium">{group.title}</h3>
      {group.note && <p className="text-xs text-muted-foreground">{group.note}</p>}
      <div className="mt-2 grid gap-3">
        {group.tokens.map((token) => (
          <Control key={token.name} token={token} />
        ))}
      </div>
    </section>
  ))
}

function FoundControls({ found }: { found: Found }) {
  return (
    <section className="mt-4">
      <h3 className="font-medium">What Shapes “{found.label}”</h3>
      <p className="mt-1 mb-3 text-muted-foreground">These change every matching part of the site. To change only this one, type /impeccable live in Claude Code.</p>
      <div className="grid gap-3">
        {found.names.map((name) => {
          const token = tokens.get(name)
          const group = [...typeGroups, ...componentGroups].find((item) => token && item.tokens.includes(token))
          return token && <Control key={name} token={group ? { ...token, label: `${group.title}: ${token.label}` } : token} />
        })}
      </div>
      {!found.names.length && <p>Nothing here uses a shared setting yet.</p>}
    </section>
  )
}

function Control({ token }: { token: Token }) {
  return token.kind === "color" ? <ColorControl token={token} /> : <NumberControl token={token} />
}

function NumberControl({ token }: { token: NumberToken }) {
  const studio = useStudio()
  const id = useId()
  const value = read(studio, "root", token.name)
  if (value === undefined) return null
  const amount = parseFloat(value)
  // People think in pixels. The code keeps rem, so text still grows with browser settings.
  const scale = token.unit === "rem" ? 16 : 1
  const shown = Number((amount * scale).toFixed(3))
  const update = (next: number) => Number.isFinite(next) && change("root", token.name, `${Number(next.toFixed(4))}${token.unit}`)
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id}>{token.label}</label>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Input
            id={id}
            type="number"
            className="h-7 w-24 text-right tabular-nums"
            value={shown}
            min={token.min * scale}
            max={token.max * scale}
            step={token.step * scale}
            onChange={(event) => update(event.target.valueAsNumber / scale)}
          />
          <span className="w-5">{token.unit === "rem" ? "px" : token.unit}</span>
        </span>
      </div>
      <Slider className="mt-2" aria-label={token.label} value={[amount]} min={token.min} max={token.max} step={token.step} onValueChange={(next) => update(Array.isArray(next) ? next[0] : (next as number))} />
      {token.help && <p className="mt-1.5 text-xs text-muted-foreground">{token.help}</p>}
    </div>
  )
}

const channels = [
  { key: "l", label: "Lightness", max: 1, step: 0.005, stops: (color: Oklch) => [0, 0.25, 0.5, 0.75, 1].map((l) => ({ ...color, l })) },
  { key: "c", label: "Strength", max: 0.37, step: 0.002, stops: (color: Oklch) => [0, 0.12, 0.25, 0.37].map((c) => ({ ...color, c })) },
  { key: "h", label: "Hue", max: 360, step: 1, stops: (color: Oklch) => Array.from({ length: 13 }, (_, step) => ({ ...color, l: 0.7, c: 0.15, h: step * 30 })) },
  { key: "a", label: "Opacity", max: 1, step: 0.01, stops: (color: Oklch) => [0, 1].map((a) => ({ ...color, a })) },
] as const

function ColorControl({ token }: { token: ColorToken }) {
  const studio = useStudio()
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState<string | null>(null)
  const part = studio.dark ? "dark" : "root"
  const value = read(studio, part, token.name)
  if (value === undefined) return null
  const color = parseColor(value)
  const behind = token.on ? parseColor(read(studio, part, token.on) ?? "") : null
  const ratio = color && behind && color.a === 1 && behind.a === 1 ? contrast(color, behind) : null
  const update = (next: Oklch) => change(part, token.name, formatColor(next))
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 rounded-md py-0.5 text-left outline-none focus-visible:ring-(length:--focus-width) focus-visible:ring-ring/50"
      >
        <span className="size-6 shrink-0 rounded-md border" style={{ background: value }} />
        <span className="flex-1">
          {token.label}
          {token.help && <span className="block text-xs text-muted-foreground">{token.help}</span>}
        </span>
        {ratio && (
          <span title="Contrast. Body text needs 4.5 or more." className={ratio < 4.5 ? "font-medium text-destructive" : "text-xs text-muted-foreground"}>
            {ratio.toFixed(1)}:1{ratio < 4.5 && " Too Low"}
          </span>
        )}
      </button>
      {open && (
        <div className="mt-2 grid gap-3 rounded-lg border p-3">
          <div className="flex items-center gap-2">
            {color && (
              <input
                type="color"
                aria-label={`Pick ${token.label}`}
                className="h-8 w-10 shrink-0 cursor-pointer rounded-md border bg-transparent p-0.5"
                value={toHex(color)}
                onChange={(event) => update({ ...parseColor(event.target.value)!, a: color.a })}
              />
            )}
            <Input
              aria-label={`${token.label} Code`}
              className="font-mono text-xs"
              value={typed ?? value}
              aria-invalid={typed !== null && !parseColor(typed)}
              onChange={(event) => {
                setTyped(event.target.value)
                const next = parseColor(event.target.value)
                if (next) update(next)
              }}
              onBlur={() => setTyped(null)}
            />
          </div>
          {color &&
            channels.map((channel) => (
              <div key={channel.key}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span>{channel.label}</span>
                  <span className="text-muted-foreground tabular-nums">{Number(color[channel.key].toFixed(3))}</span>
                </div>
                <Slider
                  aria-label={`${token.label} ${channel.label}`}
                  className="[&_[data-slot=slider-range]]:bg-transparent [&_[data-slot=slider-track]]:h-2.5 [&_[data-slot=slider-track]]:bg-(image:--track)"
                  style={{ "--track": `linear-gradient(to right, ${channel.stops(color).map(formatColor).join(", ")})` } as React.CSSProperties}
                  value={[color[channel.key]]}
                  min={0}
                  max={channel.max}
                  step={channel.step}
                  onValueChange={(next) => update({ ...color, [channel.key]: Array.isArray(next) ? next[0] : next })}
                />
              </div>
            ))}
          {color && !fitsScreen(color) && <p className="text-xs text-muted-foreground">Stronger than most screens can show. Many people will see a softer version.</p>}
        </div>
      )}
    </div>
  )
}

function Dropdown({ label, value, items, onChange }: { label: string; value: string | null; items: { value: string; label: string; group?: string }[]; onChange: (value: string) => void }) {
  const row = (item: (typeof items)[number]) => (
    <SelectItem key={item.value} value={item.value}>
      {item.label}
    </SelectItem>
  )
  const headers = [...new Set(items.map((item) => item.group))]
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{label}</span>
      <Select items={items} value={value} onValueChange={(next) => next && onChange(next)}>
        <SelectTrigger size="sm" aria-label={label} className="w-44">
          <SelectValue placeholder="Choose" />
        </SelectTrigger>
        <SelectContent data-design-studio style={steady} alignItemWithTrigger={false}>
          {headers.map((header) =>
            header ? (
              <SelectGroup key={header}>
                <SelectLabel>{header}</SelectLabel>
                {items.filter((item) => item.group === header).map(row)}
              </SelectGroup>
            ) : (
              items.filter((item) => !item.group).map(row)
            )
          )}
        </SelectContent>
      </Select>
    </div>
  )
}

function FontControl({ role }: { role: FontRole }) {
  const studio = useStudio()
  const value = read(studio, "fonts", role)
  if (value === undefined) return <p className="text-muted-foreground">{fontRoles[role]}: a custom font. Ask Claude to change it.</p>
  // The Mono menu lists mono fonts first.
  const order = Object.entries(fontGroups).sort(([a], [b]) => (role === "mono" ? Number(b === "Mono") - Number(a === "Mono") : 0))
  const items = order.flatMap(([group, names]) => names.map((name) => ({ value: name, label: name, group })))
  if (!fontNames.includes(value)) items.unshift({ value, label: value, group: "On This Site" })
  return <Dropdown label={fontRoles[role]} value={value} items={items} onChange={(next) => change("fonts", role, next)} />
}

function OptionsTab() {
  const studio = useStudio()
  const [name, setName] = useState("")
  const all = Object.entries(options)
  const looks = Object.keys(studio.looks).sort()
  const active = currentLook(studio)
  const row = ([id, option]: (typeof all)[number]) => (
    <Dropdown
      key={id}
      label={option.label}
      value={read(studio, "options", id) ?? option.value}
      items={Object.entries(option.choices).map(([value, label]) => ({ value, label }))}
      onChange={(next) => change("options", id, next)}
    />
  )
  const preview = all.filter(([, option]) => option.preview)
  const designs = all.filter(([, option]) => !option.preview)
  return (
    <>
      {preview.length > 0 && (
        <section className="mt-5 grid gap-3">
          <h3 className="font-medium">Preview Only</h3>
          {preview.map(row)}
          <p className="text-xs text-muted-foreground">Shows what each person would see. It is not real security.</p>
        </section>
      )}
      <section className="mt-5 grid gap-3">
        <h3 className="font-medium">Designs to Compare</h3>
        {designs.map(row)}
        {!designs.length && <p className="text-muted-foreground">None yet. Ask Claude: “Add a design option for the navigation: top bar or side panel.”</p>}
      </section>
      <section className="mt-5 grid gap-2">
        <h3 className="font-medium">Saved Looks</h3>
        {looks.map((look) => (
          <div key={look} className="flex gap-1">
            <Button size="sm" variant={active === look ? "secondary" : "outline"} aria-pressed={active === look} className="min-w-0 flex-1 justify-start" onClick={() => applyLook(look)}>
              <span className="truncate">{look}</span>
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label={`Delete ${look}`} onClick={() => void deleteLook(look)}>
              <Trash2Icon />
            </Button>
          </div>
        ))}
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (!name.trim()) return
            void saveLook(name.trim())
            setName("")
          }}
        >
          <Input aria-label="Look Name" placeholder="Name this look" maxLength={40} className="h-7" value={name} onChange={(event) => setName(event.target.value)} />
          <Button size="sm" type="submit" variant="outline" disabled={!name.trim()}>
            Keep
          </Button>
        </form>
        <p className="text-xs text-muted-foreground">Keeps every setting on screen, so you can switch between whole designs.</p>
      </section>
    </>
  )
}
