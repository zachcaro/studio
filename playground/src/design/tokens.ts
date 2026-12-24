// Every control in the Design Studio. Each name matches a CSS variable in globals.css.
export type NumberToken = {
  kind: "number"
  name: string
  label: string
  min: number
  max: number
  step: number
  unit: "" | "em" | "rem" | "px" | "%"
  help?: string
}
export type ColorToken = { kind: "color"; name: string; label: string; on?: string; help?: string }
export type Token = NumberToken | ColorToken
export type Group = { title: string; note?: string; tokens: Token[] }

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
      color("overlay", "Shade Behind Dialogs"),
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
      number("body-weight", "Weight", [300, 600, 50], ""),
      number("body-tracking", "Letter Spacing", [-0.05, 0.1, 0.005], "em"),
    ],
  },
  {
    title: "Small Text",
    tokens: [
      number("text-sm", "Size", [0.625, 1.25, 0.0625], "rem", "Buttons, tables and fields"),
      number("text-sm--line-height", "Line Height", [1, 2.2, 0.01], ""),
      number("weight-medium", "Label Weight", [400, 800, 50], "", "Labels, titles and menu text"),
    ],
  },
  {
    title: "Tiny Text",
    tokens: [
      number("text-xs", "Size", [0.5625, 1, 0.0625], "rem", "Badges, shortcuts and notes"),
      number("text-xs--line-height", "Line Height", [1, 2, 0.01], ""),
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
      number("side-width", "Sidebar Width", [10, 24, 0.5], "rem"),
    ],
  },
  {
    title: "Lines and Depth",
    tokens: [
      number("line-width", "Border Thickness", [0, 4, 0.5], "px"),
      number("outline-strength", "Outline Strength", [0, 100, 1], "%", "The thin edge around cards, menus and dialogs"),
      number("focus-width", "Focus Ring Thickness", [2, 6, 0.5], "px", "Shows keyboard users where they are"),
      number("shadow-strength", "Shadow Strength", [0, 5, 0.1], ""),
      number("icon-line", "Icon Line Thickness", [1, 3, 0.25], ""),
    ],
  },
  { title: "Motion", tokens: [number("motion", "Animation Length", [0, 3, 0.1], "", "0 is instant. 2 is twice as slow.")] },
]

const corners = (name: string, max = 4) => number(`${name}-round`, "Corners", [0, max, 0.1], "")
export const componentGroups: Group[] = [
  { title: "Alerts, Items and Messages", note: "Also accordions, toasts, attachments and empty states", tokens: [corners("box")] },
  { title: "Avatars", tokens: [number("avatar-radius", "Corners", [0, 50, 1], "%", "50% is a circle")] },
  { title: "Badges", tokens: [corners("badge"), number("badge-weight", "Weight", [400, 800, 50], "")] },
  {
    title: "Buttons",
    note: "Also toggles and sidebar links",
    tokens: [
      corners("button"),
      number("button-scale", "Height", [0.75, 2, 0.05], "", "Keep tap areas at least 24px tall, and near 44px on phones"),
      number("button-pad", "Side Padding", [0.5, 4, 0.1], ""),
      number("button-weight", "Weight", [400, 800, 50], ""),
    ],
  },
  {
    title: "Cards",
    tokens: [corners("card"), number("card-pad", "Padding", [0.5, 3, 0.1], ""), number("card-lift", "Shadow", [0, 4, 0.1], "")],
  },
  { title: "Checkboxes", tokens: [corners("check", 1)] },
  { title: "Dialogs", note: "Also alert dialogs, sheets and drawers", tokens: [corners("dialog")] },
  {
    title: "Fields",
    note: "Inputs, selects, comboboxes, code entry and text areas",
    tokens: [corners("field"), number("field-scale", "Height", [0.75, 2, 0.05], "")],
  },
  { title: "Menus", note: "Also popovers, tooltips, command menus and navigation menus", tokens: [corners("menu")] },
  { title: "Switches, Sliders and Progress", tokens: [number("track-radius", "Corners", [0, 1, 0.0625], "rem")] },
  { title: "Tables", tokens: [number("table-scale", "Row Height", [0.5, 3, 0.1], "")] },
  { title: "Tabs", tokens: [corners("tabs"), number("tabs-scale", "Height", [0.75, 2, 0.05], "")] },
]

export const groups = [...colorGroups, ...typeGroups, ...layoutGroups, ...componentGroups]
export const tokens = new Map(groups.flatMap((group) => group.tokens).map((token) => [token.name, token]))

// Free Google fonts that come in every weight, grouped the way the menus show them
export const fontGroups = {
  "Sans Serif": ["Archivo", "Bricolage Grotesque", "DM Sans", "Figtree", "Geist", "Hanken Grotesk", "Instrument Sans", "Inter", "Manrope", "Outfit", "Plus Jakarta Sans", "Schibsted Grotesk", "Work Sans"],
  Serif: ["Fraunces", "Literata", "Lora", "Newsreader", "Playfair Display", "Source Serif 4"],
  Mono: ["Fira Code", "Geist Mono", "JetBrains Mono", "Martian Mono", "Red Hat Mono", "Roboto Mono", "Source Code Pro", "Spline Sans Mono"],
}
export const fontNames = Object.values(fontGroups).flat()
export const fontRoles = { heading: "Heading Font", sans: "Body Font", mono: "Mono Font" } as const
export type FontRole = keyof typeof fontRoles
