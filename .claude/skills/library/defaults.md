# What shadcn Cannot Do

The default for each gap. Use it without asking which library, but add it only when a page needs it. If Zach names a different one, use his.

| Need | Default | Install or Use | Watch For |
|---|---|---|---|
| Animated icons | lucide-animated | `npx shadcn@latest add @lucide-animated/[icon]` | Two or three on a page at most |
| Animated text and reveals | Motion-Primitives | `npx shadcn@latest search @motion-primitives -q "text"` | One standout moment per page |
| Brand logos | svgl | `npx shadcn@latest search @svgl -q "[brand]"` | Follow each brand's logo rules |
| Diagrams people can move | React Flow | `npm install @xyflow/react`; styled parts from `https://ui.reactflow.dev/[component]` | Keep the credit. For a still picture, a plain SVG is lighter |
| Heatmap calendars | Evil Charts | `npx shadcn@latest add @evilcharts/recharts-heatmap-chart` | Set a height such as `h-40`, or it is blank. On phones, let it scroll sideways. In dark mode, reverse its colors |
| Maps | mapcn | `npx shadcn@latest add @mapcn/map` | Loads map pictures from CARTO. Keep the credit. For one address, a link to Google Maps is lighter |
| Page sections | Facade UI | `npx shadcn@latest search @facadeui` | Replace its text and colors |
| Sankey charts | Evil Charts | `npx shadcn@latest add @evilcharts/recharts-sankey-chart` | Leave a right margin for the last labels |

## Charts

shadcn charts are the default for area, bar, line, pie, radar and radial. They are installed and small. Evil Charts has all of those too, on the same engine (Recharts), with more built-in looks and more code. Use one of them for everyday charts across a whole site, never both.

- Take the `recharts` versions, not `echarts`. ECharts is a second engine.
- Colors: `{ light: ["var(--chart-1)"], dark: ["var(--chart-1)"] }`, so the Design Studio still controls them.
- Undecided? Add a design option called Chart Style, compare, then delete the loser. `playground/src/app/extras/extras.tsx` has a working example of every default here.

## After Installing One

- mapcn adds styles with `!important` to `globals.css`. Replace them with `playground/src/app/extras/vendor.css`, imported by the page that shows the map.
- Files copied from a library may fail this project's lint rules. Turn off only those rules, only for those files, as `playground/eslint.config.mjs` does.
