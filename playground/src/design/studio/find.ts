import { componentGroups, tokens } from "../tokens"

const fixed: Record<string, string[]> = {
  "gap-group": ["group-gap"],
  "mt-group": ["group-gap"],
  "max-w-page": ["page-width"],
  "px-gutter": ["page-gutter"],
  "py-section": ["section-gap"],
  "text-base": ["text-base", "text-base--line-height"],
  "text-sm": ["text-sm", "text-sm--line-height"],
  "text-xs": ["text-xs", "text-xs--line-height"],
  "font-medium": ["weight-medium"],
  "bg-overlay": ["overlay"],
  border: ["line-width"],
}

// The settings each component's own code reads, such as --button-radius
const prefixes = componentGroups.flatMap((group) => group.tokens.map((token) => token.name))
const own = (name: string) => {
  const used = [...name.matchAll(/--(\w+)-(radius|scale|pad|weight|shadow)/g)].map(([, part]) => part)
  return prefixes.filter((token) => used.some((part) => token.startsWith(`${part}-`)))
}

/** Which controls shape this element, nearest first. Reads its classes, then its parents'. */
export function findControls(element: Element) {
  const found = new Set<string>()
  for (let node: Element | null = element; node && found.size < 10; node = node.parentElement) {
    for (const full of node.classList) {
      const name = full.split(":").at(-1)?.split("/")[0] ?? ""
      const level = name.match(/^heading-([1-4])$/)?.[1]
      if (level) for (const part of ["size", "weight", "leading", "tracking"]) found.add(`h${level}-${part}`)
      // States such as hover: describe a moment, not what is on screen now.
      if (/(hover|focus|active|disabled|invalid|dark|expanded|open)[^:]*:/.test(full)) continue
      own(full).forEach((token) => found.add(token))
      if (/--(button|field|card|box|menu|dialog|badge|check|tabs)-radius/.test(full)) found.add("radius")
      if (/^shadow-(sm|md|lg|xl)$/.test(name)) found.add("shadow-strength")
      if (full.includes("--outline-strength")) found.add("outline-strength")
      fixed[name]?.forEach((token) => found.add(token))
      if (/^rounded-(?!none|full)/.test(name) || name === "rounded") found.add("radius")
      const color = name.match(/^(?:bg|text|border|ring|fill|stroke)-([\w-]+)$/)?.[1]
      if (color && tokens.get(color)?.kind === "color") found.add(color)
      if (/^(p|px|py|gap|m|mt|mb|h)-[\d.]+$/.test(name)) found.add("spacing")
    }
  }
  return [...found].slice(0, 14)
}
