// Every control in the Design Studio. Each name matches a CSS variable in globals.css.
export type NumberToken = {
  kind: "number"
  name: string
  label: string
  min: number
  max: number
  step: number
  unit: "" | "em" | "rem"
  help?: string
}
export type ColorToken = { kind: "color"; name: string; label: string; on?: string; help?: string }
export type Token = NumberToken | ColorToken
export type Group = { title: string; tokens: Token[] }

const color = (name: string, label: string, on?: string, help?: string): ColorToken => ({ kind: "color", name, label, on, help })
const number = (
  name: string,
  label: string,
  [min, max, step]: [number, number, number],
  unit: NumberToken["unit"],
  help?: string
): NumberToken => ({ kind: "number", name, label, min, max, step, unit, help })

const heading = (level: number): Group => ({
  title: `Heading ${level}`,
  tokens: [
    number(`h${level}-size`, "Size", [0.75, 7, 0.0625], "rem", level < 3 ? "Shrinks on phones by itself" : undefined),
    number(`h${level}-weight`, "Weight", [100, 900, 50], ""),
    number(`h${level}-leading`, "Line Height", [0.8, 2, 0.01], ""),
    number(`h${level}-tracking`, "Letter Spacing", [-0.1, 0.2, 0.005], "em"),
  ],
})

export const colorGroups: Group[] = [
  {
    title: "Brand",
    tokens: [
      color("primary", "Primary", undefined, "Main buttons"),
      color("primary-foreground", "Text on Primary", "primary"),
      color("secondary", "Secondary", undefined, "Quieter buttons"),
      color("secondary-foreground", "Text on Secondary", "secondary"),
      color("accent", "Accent (Tertiary)", undefined, "Hover and selected items"),
      color("accent-foreground", "Text on Accent", "accent"),
    ],
  },
  {
    title: "Page",
    tokens: [
      color("background", "Page Background"),
      color("foreground", "Text", "background"),
      color("muted", "Quiet Background"),
      color("muted-foreground", "Quiet Text", "background"),
      color("card", "Card"),
      color("card-foreground", "Text on Card", "card"),
      color("popover", "Menu"),
      color("popover-foreground", "Text on Menu", "popover"),
    ],
  },
  {
    title: "Lines and Status",
    tokens: [
      color("border", "Border"),
      color("input", "Field Border"),
      color("ring", "Focus Ring"),
      color("destructive", "Error or Delete", "background"),
    ],
  },
  { title: "Charts", tokens: [1, 2, 3, 4, 5].map((n) => color(`chart-${n}`, `Chart ${n}`)) },
  {
    title: "Sidebar",
    tokens: [
      color("sidebar", "Sidebar"),
      color("sidebar-foreground", "Text on Sidebar", "sidebar"),
      color("sidebar-primary", "Sidebar Primary"),
      color("sidebar-primary-foreground", "Text on Primary", "sidebar-primary"),
      color("sidebar-accent", "Sidebar Accent"),
      color("sidebar-accent-foreground", "Text on Accent", "sidebar-accent"),
      color("sidebar-border", "Sidebar Border"),
      color("sidebar-ring", "Sidebar Focus Ring"),
    ],
  },
]

export const typeGroups: Group[] = [
  ...[1, 2, 3, 4].map(heading),
  {
    title: "Body Text",
    tokens: [
      number("text-base", "Size", [0.75, 1.5, 0.0625], "rem"),
      number("text-base--line-height", "Line Height", [1, 2.2, 0.01], ""),
    ],
  },
  {
    title: "Small Text",
    tokens: [
      number("text-sm", "Size", [0.625, 1.25, 0.0625], "rem", "Buttons, tables and fields"),
      number("text-sm--line-height", "Line Height", [1, 2.2, 0.01], ""),
    ],
  },
]

export const layoutGroups: Group[] = [
  { title: "Corners", tokens: [number("radius", "Border Radius", [0, 3.125, 0.0625], "rem")] },
  {
    title: "Spacing",
    tokens: [
      number("spacing", "Density", [0.15, 0.4, 0.005], "rem", "Space inside and between everything"),
      number("section-gap", "Space Around Sections", [0, 12, 0.25], "rem"),
      number("group-gap", "Gap Between Items", [0, 5, 0.125], "rem"),
    ],
  },
  {
    title: "Page",
    tokens: [
      number("page-width", "Page Width", [40, 110, 1], "rem"),
      number("page-gutter", "Side Margin", [0, 6, 0.125], "rem"),
    ],
  },
]

export const groups = [...colorGroups, ...typeGroups, ...layoutGroups]
export const tokens = new Map(groups.flatMap((group) => group.tokens).map((token) => [token.name, token]))

// Free Google fonts that come in every weight
export const fontNames = [
  "Archivo",
  "Bricolage Grotesque",
  "DM Sans",
  "Figtree",
  "Fraunces",
  "Geist",
  "Hanken Grotesk",
  "Instrument Sans",
  "Inter",
  "Literata",
  "Lora",
  "Manrope",
  "Newsreader",
  "Outfit",
  "Playfair Display",
  "Plus Jakarta Sans",
  "Schibsted Grotesk",
  "Source Serif 4",
  "Work Sans",
]
export const fontRoles = { heading: "Heading Font", sans: "Body Font" } as const
export type FontRole = keyof typeof fontRoles
