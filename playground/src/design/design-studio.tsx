"use client"

import dynamic from "next/dynamic"

// Loads only while you work. The live site gets an empty component.
export const DesignStudio =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("./studio/panel").then((file) => file.Panel), { ssr: false })
    : () => null
