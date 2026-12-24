import { Geist } from "next/font/google"

// The Design Studio changes the font names here. Keep one line per font.
export const sans = Geist({ variable: "--font-sans", subsets: ["latin"] })
export const heading = Geist({ variable: "--font-display", subsets: ["latin"] })

export const fontVariables = `${sans.variable} ${heading.variable}`
