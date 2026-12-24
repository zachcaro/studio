import { tokens } from "../tokens"

const fixed: Record<string, string[]> = {
  "gap-group": ["group-gap"],
  "mt-group": ["group-gap"],
  "max-w-page": ["page-width"],
  "px-gutter": ["page-gutter"],
  "py-section": ["section-gap"],
  "text-base": ["text-base", "text-base--line-height"],
  "text-sm": ["text-sm", "text-sm--line-height"],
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
      fixed[name]?.forEach((token) => found.add(token))
      if (/^rounded-(?!none|full)/.test(name) || name === "rounded") found.add("radius")
      const color = name.match(/^(?:bg|text|border|ring|fill|stroke)-([\w-]+)$/)?.[1]
      if (color && tokens.get(color)?.kind === "color") found.add(color)
      if (/^(p|px|py|gap|m|mt|mb|h)-[\d.]+$/.test(name)) found.add("spacing")
    }
  }
  return [...found].slice(0, 12)
}
