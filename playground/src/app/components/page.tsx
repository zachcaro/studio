import type { Metadata } from "next"
import { readdirSync } from "node:fs"
import path from "node:path"

import { Demos } from "./demos"

export const metadata: Metadata = { title: "Components" }

export default function ComponentsPage() {
  const installed = readdirSync(path.join(process.cwd(), "src/components/ui"))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => file.replace(".tsx", ""))
    .sort()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        The shadcn parts you will use most, grouped by job. Click them, tab through
        them, and change them.
      </p>
      <Demos />
      <section aria-labelledby="installed" className="border-t py-10">
        <h2 id="installed" className="text-xl font-semibold">
          Everything Installed
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {installed.length} files in src/components/ui. Each name links to its shadcn page.
        </p>
        <ul className="mt-4 columns-2 gap-6 text-sm sm:columns-3 md:columns-4">
          {installed.map((name) => (
            <li key={name}>
              <a
                href={`https://ui.shadcn.com/docs/components/${name}`}
                className="inline-block py-1 underline-offset-4 hover:underline"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
