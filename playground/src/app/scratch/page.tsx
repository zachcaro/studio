import type { Metadata } from "next"

export const metadata: Metadata = { title: "Scratch" }

// Replace anything in here. To keep an experiment, copy this folder and rename it.
export default function ScratchPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Scratch</h1>
      <p className="mt-2 text-muted-foreground">
        An empty page to build on. Edit src/app/scratch/page.tsx.
      </p>
    </div>
  )
}
