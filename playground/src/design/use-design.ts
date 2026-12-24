"use client"

import { useSyncExternalStore } from "react"

import saved from "./options.json"

type Options = typeof saved
export type OptionId = keyof Options
export type Option = { label: string; choices: Record<string, string>; value: string; preview?: boolean }
export const options = saved as Record<string, Option>

// Choices being tried in the Design Studio. Always empty on the live site.
let trying: Record<string, string> = {}
const listeners = new Set<() => void>()

export function tryOptions(next: Record<string, string>) {
  trying = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** The current choice for a design option: const nav = useDesign("navigation") */
export function useDesign<Id extends OptionId>(id: Id) {
  const value = options[id].value
  return useSyncExternalStore(
    subscribe,
    () => trying[id] ?? value,
    () => value
  ) as Options[Id] extends { choices: infer Choices } ? keyof Choices & string : string
}
