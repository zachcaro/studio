import type { ReactNode } from "react"

export function Group({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="grid gap-6 border-t py-10 md:grid-cols-[14rem_1fr]">
      <div>
        <h2 className="heading-2">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      </div>
      <div className="grid min-w-0 gap-8">{children}</div>
    </section>
  )
}

export function Demo({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 text-sm font-medium text-muted-foreground">{name}</h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}
