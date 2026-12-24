// OKLCH: lightness 0-1, chroma (strength) 0-0.37, hue 0-360, opacity 0-1.
export type Oklch = { l: number; c: number; h: number; a: number }

const round = (value: number, places: number) => Number(value.toFixed(places))

export function parseColor(text: string): Oklch | null {
  const value = text.trim().toLowerCase()
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/)?.[1]
  if (hex) return fromHex(hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex)
  const parts = value.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+|none)(?:deg)?\s*(?:\/\s*([\d.]+%?)\s*)?\)$/)
  if (!parts) return null
  const read = (part: string) => (part.endsWith("%") ? parseFloat(part) / 100 : parseFloat(part))
  const color = { l: read(parts[1]), c: read(parts[2]), h: parseFloat(parts[3]) || 0, a: parts[4] ? read(parts[4]) : 1 }
  return Object.values(color).every(Number.isFinite) ? color : null
}

export function formatColor({ l, c, h, a }: Oklch) {
  const alpha = a < 1 ? ` / ${round(a * 100, 1)}%` : ""
  return `oklch(${round(l, 4)} ${round(c, 4)} ${round(h, 2)}${alpha})`
}

function fromHex(hex: string): Oklch {
  const [r, g, b] = [0, 2, 4].map((at) => {
    const part = parseInt(hex.slice(at, at + 2), 16) / 255
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
  })
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const c = Math.hypot(x, y)
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: c < 0.0005 ? 0 : c,
    h: c < 0.0005 ? 0 : ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
    a: 1,
  }
}

function toLinear({ l, c, h }: Oklch) {
  const x = c * Math.cos((h * Math.PI) / 180)
  const y = c * Math.sin((h * Math.PI) / 180)
  const L = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3
  const M = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3
  const S = (l - 0.0894841775 * x - 1.291485548 * y) ** 3
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ]
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** True when an ordinary screen can show this color exactly. */
export const fitsScreen = (color: Oklch) => toLinear(color).every((part) => part > -0.002 && part < 1.002)

export function toHex(color: Oklch) {
  const parts = toLinear(color).map((part) => {
    const value = clamp(part)
    return Math.round(255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055))
  })
  return `#${parts.map((part) => part.toString(16).padStart(2, "0")).join("")}`
}

/** WCAG contrast. Body text needs 4.5 or more. */
export function contrast(first: Oklch, second: Oklch) {
  const [low, high] = [first, second]
    .map((color) => {
      const [r, g, b] = toLinear(color).map(clamp)
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    })
    .sort((a, b) => a - b)
  return (high + 0.05) / (low + 0.05)
}
