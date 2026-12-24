import type { Metadata } from "next"

export const metadata: Metadata = { title: "Scratch" }

// Replace anything in here. To keep an experiment, copy this folder and rename it.
export default function ScratchPage() {
  return (
    <div className="mx-auto max-w-page px-gutter py-12">
      <h1 className="heading-1">Scratch</h1>
      <p className="mt-2 text-muted-foreground">
        An empty page to build on. Edit src/app/scratch/page.tsx.
      </p>
    </div>
  )
}
