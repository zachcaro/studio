import type { Metadata } from "next"

import { DesignStudio } from "@/design/design-studio"
import { fontVariables } from "@/design/fonts"
import { site } from "@/lib/site"

import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="min-h-dvh font-sans">
        <main>{children}</main>
        <DesignStudio />
      </body>
    </html>
  )
}
