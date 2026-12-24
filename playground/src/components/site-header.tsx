"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { useDesign } from "@/design/use-design"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Sample" },
  { href: "/components", label: "Components" },
  { href: "/extras", label: "Extras" },
  { href: "/scratch", label: "Scratch" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const layout = useDesign("navigation")
  const side = layout === "side"

  return (
    <header data-side={side || undefined} className={cn("border-b", side && "md:w-56 md:shrink-0 md:border-r md:border-b-0")}>
      <div
        className={cn(
          "mx-auto flex min-h-14 max-w-page items-center gap-4 px-gutter",
          layout === "split" && "justify-between",
          layout === "centered" && "flex-col justify-center gap-1 py-3",
          side && "justify-between md:sticky md:top-0 md:flex-col md:items-stretch md:justify-start md:py-6"
        )}
      >
        <span className={cn("font-semibold", layout !== "centered" && "hidden sm:inline", side && "md:px-3")}>Playground</span>
        <nav aria-label="Main" className={cn("flex gap-1", side && "md:flex-col")}>
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium outline-none hover:bg-muted focus-visible:ring-(length:--focus-width) focus-visible:ring-ring/50",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
