import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"

import { SiteHeader } from "@/components/site-header"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DesignStudio } from "@/design/design-studio"
import { fontVariables } from "@/design/fonts"

import "./globals.css"

const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: { default: "Playground", template: "%s | Playground" },
  description: "A place to try shadcn components and page ideas.",
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} ${mono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans has-[header[data-side]]:md:flex-row">
        <TooltipProvider>
          <SiteHeader />
          <main className="min-w-0 flex-1">{children}</main>
        </TooltipProvider>
        <Toaster />
        <DesignStudio />
      </body>
    </html>
  )
}
