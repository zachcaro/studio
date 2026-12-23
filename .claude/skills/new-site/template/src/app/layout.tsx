import type { Metadata } from "next"
import { Geist } from "next/font/google"

import { site } from "@/lib/site"

import "./globals.css"

// Placeholder font. The brand kit step replaces it.
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <main>{children}</main>
      </body>
    </html>
  )
}
