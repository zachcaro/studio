import type { Metadata } from "next"

import { Extras } from "./extras"
import "@xyflow/react/dist/style.css"
import "./vendor.css"

export const metadata: Metadata = { title: "Beyond shadcn" }

export default function ExtrasPage() {
  return (
    <div className="mx-auto max-w-page px-gutter py-12">
      <h1 className="heading-1">Beyond shadcn</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        The default pick for each job shadcn does not cover. They live here to try. A new
        site gets one only when a page needs it.
      </p>
      <Extras />
    </div>
  )
}
