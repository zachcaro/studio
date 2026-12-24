import type { Metadata } from "next"

import { site } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// A blank start on purpose. Run /brand-kit before designing this page.
export default function HomePage() {
  return (
    <div className="mx-auto max-w-page px-gutter py-section">
      <h1 className="heading-1">{site.name}</h1>
      <p className="mt-2 text-muted-foreground">Next step: type /brand-kit in Claude Code.</p>
    </div>
  )
}
