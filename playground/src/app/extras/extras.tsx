"use client"

import { useSyncExternalStore } from "react"
import { Background, Controls, ReactFlow, type Edge, type Node } from "@xyflow/react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { EvilBarChart } from "@/components/evilcharts/charts/recharts-bar-chart"
import { EvilHeatmapChart } from "@/components/evilcharts/charts/recharts-heatmap-chart"
import { EvilSankeyChart } from "@/components/evilcharts/charts/recharts-sankey-chart"
import { Map, MapControls, MapMarker, MarkerContent, MarkerPopup } from "@/components/map"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useDesign } from "@/design/use-design"

import { Demo, Group } from "../components/parts"

const watchTheme = (listener: () => void) => {
  const observer = new MutationObserver(listener)
  observer.observe(document.documentElement, { attributeFilter: ["class"] })
  return () => observer.disconnect()
}
const useTheme = () =>
  useSyncExternalStore(
    watchTheme,
    () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light" as const
  )

const token = (...names: string[]) => {
  const colors = names.map((name) => `var(--${name})`)
  return { light: colors, dark: colors }
}

const bookings = [
  { month: "May", online: 42, phone: 24 },
  { month: "Jun", online: 61, phone: 30 },
  { month: "Jul", online: 74, phone: 28 },
  { month: "Aug", online: 58, phone: 21 },
]
const bookingConfig = {
  online: { label: "Online", color: "var(--chart-2)", colors: token("chart-2") },
  phone: { label: "Phone", color: "var(--chart-1)", colors: token("chart-1") },
}

const visits = {
  nodes: ["Search", "Social", "HomePage", "Booked", "Left"].map((name) => ({ name })),
  links: [
    { source: 0, target: 2, value: 620 },
    { source: 1, target: 2, value: 240 },
    { source: 2, target: 3, value: 310 },
    { source: 2, target: 4, value: 550 },
  ],
}
const visitConfig = {
  Search: { label: "Search", colors: token("chart-2") },
  Social: { label: "Social", colors: token("chart-1") },
  HomePage: { label: "Home Page", colors: token("chart-3") },
  Booked: { label: "Booked", colors: token("chart-4") },
  Left: { label: "Left", colors: token("chart-1") },
}

// Made-up rounds per day, busier in summer and on weekends
const rounds = Array.from({ length: 365 }, (_, index) => {
  const day = new Date(Date.UTC(2026, 0, 1 + index))
  const season = Math.max(0, Math.sin(((index - 60) / 365) * 2 * Math.PI))
  const weekend = day.getUTCDay() % 6 === 0 ? 40 : 0
  return { date: day.toISOString().slice(0, 10), value: Math.round(10 + season * 90 + weekend + ((index * 37) % 23)) }
})
// Busy days stand out: darkest in light mode, brightest in dark mode
const heat = token("chart-1", "chart-2", "chart-3", "chart-5")
const roundConfig = { rounds: { label: "Rounds", colors: { light: heat.light, dark: [...heat.dark].reverse() } } }

const box = { width: 140 }
const steps: Node[] = [
  { id: "visit", type: "input", position: { x: 0, y: 60 }, data: { label: "Visits Site" }, style: box },
  { id: "book", position: { x: 220, y: 0 }, data: { label: "Books Online" }, style: box },
  { id: "call", position: { x: 220, y: 120 }, data: { label: "Calls the Shop" }, style: box },
  { id: "play", type: "output", position: { x: 440, y: 60 }, data: { label: "Plays a Round" }, style: box },
].map((node) => ({ ...node, sourcePosition: "right", targetPosition: "left" }) as Node)
const lines: Edge[] = [
  { id: "a", source: "visit", target: "book" },
  { id: "b", source: "visit", target: "call" },
  { id: "c", source: "book", target: "play" },
  { id: "d", source: "call", target: "play" },
]

function Bars() {
  if (useDesign("chartStyle") === "evil")
    return (
      <EvilBarChart data={bookings} config={bookingConfig} xDataKey="month" className="h-64 w-full">
        <EvilBarChart.Grid />
        <EvilBarChart.XAxis dataKey="month" />
        <EvilBarChart.Legend />
        <EvilBarChart.Tooltip />
        <EvilBarChart.Bar dataKey="online" />
        <EvilBarChart.Bar dataKey="phone" />
      </EvilBarChart>
    )
  return (
    <ChartContainer config={bookingConfig} className="h-64 w-full">
      <BarChart data={bookings} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="online" fill="var(--color-online)" radius={4} />
        <Bar dataKey="phone" fill="var(--color-phone)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

export function Extras() {
  const theme = useTheme()
  return (
    <div className="mt-10">
      <Group title="Charts" note="shadcn covers everyday charts. Evil Charts adds Sankey charts and heatmaps.">
        <Demo name="Bar Chart (Switch Chart Style in the Design Studio Under Options)">
          <Bars />
        </Demo>
        <Demo name="Sankey Chart by Evil Charts">
          <div role="img" aria-label="Search sent 620 visits and social 240. 310 visits ended in a booking." className="w-full">
            <EvilSankeyChart data={visits} config={visitConfig} sankeyProps={{ margin: { right: 72 } }} className="h-64 w-full">
              <EvilSankeyChart.Node>
                <EvilSankeyChart.NodeLabel position="outside" showValues />
              </EvilSankeyChart.Node>
              <EvilSankeyChart.Link variant="source" />
              <EvilSankeyChart.Tooltip />
            </EvilSankeyChart>
          </div>
        </Demo>
        <Demo name="Heatmap by Evil Charts">
          <div tabIndex={0} role="group" aria-label="Rounds per day in 2026" className="w-full overflow-x-auto">
            <EvilHeatmapChart data={rounds} config={roundConfig} range={2026} className="h-40 w-full min-w-2xl">
              <EvilHeatmapChart.Cell dataKey="rounds" />
              <EvilHeatmapChart.MonthLabel />
              <EvilHeatmapChart.DayLabel />
              <EvilHeatmapChart.Tooltip />
              <EvilHeatmapChart.Legend />
            </EvilHeatmapChart>
          </div>
        </Demo>
      </Group>
      <Group title="Maps" note="mapcn. Map pictures come from CARTO, so keep the credit in the corner.">
        <Demo name="Map">
          <div className="h-80 w-full overflow-hidden rounded-(--card-radius) border">
            <Map theme={theme} center={[-84.17, 35.88]} zoom={11} cooperativeGestures>
              <MapMarker longitude={-84.17} latitude={35.88}>
                <MarkerContent>
                  <span className="block size-4 rounded-full border-2 border-background bg-primary shadow-md" />
                </MarkerContent>
                <MarkerPopup>Farragut, Tennessee</MarkerPopup>
              </MapMarker>
              <MapControls />
            </Map>
          </div>
        </Demo>
      </Group>
      <Group title="Diagrams" note="React Flow. Boxes and lines people can move.">
        <Demo name="Diagram">
          <div className="h-80 w-full overflow-hidden rounded-(--card-radius) border">
            <ReactFlow defaultNodes={steps} defaultEdges={lines} fitView fitViewOptions={{ minZoom: 0.7 }} preventScrolling={false} zoomOnScroll={false} aria-label="How a visitor becomes a player">
              <Background />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>
        </Demo>
      </Group>
    </div>
  )
}
