import type { Metadata } from "next"

import { site } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// A blank start on purpose. Run /brand-kit before designing this page.
export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{site.name}</h1>
      <p className="mt-2 text-muted-foreground">Next step: type /brand-kit in Claude Code.</p>
    </div>
  )
}
