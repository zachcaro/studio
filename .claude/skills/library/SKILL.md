---
name: library
description: Picks where a component, animation, icon, chart, map or page section should come from, then installs it cleanly. Use when a page needs a new UI piece, feels flat, or needs motion, or when the user asks which library to use.
argument-hint: "[what you need]"
---

# Library

This skill decides **which** piece to use. The `shadcn` skill knows **how** to install and use it. `libraries.md`, next to this file, is Zach's ranked list. Search it by category; do not read all of it.

## Pick in This Order

1. A shadcn component already in the project.
2. An official shadcn component.
3. The **Pick** for that category in `libraries.md`, then a **Backup** if it does not fit.
4. Custom code, only if none of those work.

| Need | Look First |
|---|---|
| Animated text or reveals | Motion-Primitives |
| Charts | shadcn/ui Charts |
| Forms, menus, dialogs | shadcn/ui |
| Icons | lucide (installed) |
| Logos of known brands | svgl |
| Maps | mapcn |
| One standout effect | React Bits or Cult UI |
| Page sections | Facade UI |
| Small interactions | MicroKit |

## Install

1. Say what you are adding, why, and what packages come with it.
2. Check the license and that it is free for client work. Pro or paid items need Zach's approval.
3. Look before installing: `npx shadcn@latest view @registry/item`, then `npx shadcn@latest add @registry/item --dry-run`.
4. Install one item, never a whole library. Do not overwrite existing files in `components/ui`.
5. Replace its colors, fonts and radius with the project's tokens, in the component's own file.
6. Match the base. This stack is Base UI, so Radix-only pieces need a reason.

## Motion

- One standout moment per page. Everything else stays quiet.
- Motion should show a change, guide attention or give feedback.
- Honor reduced motion, and keep content visible if scripts fail.
- Animate `transform` and `opacity`. Do not animate the main heading or hero image in; it delays the page's largest item.
- Load heavy effects only on the page that uses them. Avoid 3D on phones.

## Done When

- It works by keyboard, at 375px and at 1280px.
- It matches its neighbors, and the build passes.
- Nothing installed is left unused.
