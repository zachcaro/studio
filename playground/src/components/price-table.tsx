"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useDesign } from "@/design/use-design"

const prices = [
  { name: "Small Job", detail: "What is included", price: "$00" },
  { name: "Medium Job", detail: "What is included", price: "$00" },
  { name: "Large Job", detail: "What is included", price: "$00" },
]

export function PriceTable() {
  const layout = useDesign("priceTable")
  const person = useDesign("viewAs")

  if (layout === "cards")
    return (
      <div className="mt-6 grid gap-group md:grid-cols-3">
        {prices.map((row) => (
          <Card key={row.name}>
            <CardHeader>
              <CardTitle>{row.name}</CardTitle>
              <CardDescription>{row.detail}</CardDescription>
            </CardHeader>
            <CardContent className="heading-2 tabular-nums">{row.price}</CardContent>
          </Card>
        ))}
      </div>
    )

  return (
    <Table className="mt-6">
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          {layout === "full" && <TableHead>Included</TableHead>}
          {person !== "visitor" && <TableHead>Staff Notes</TableHead>}
          <TableHead className="text-right">Price</TableHead>
          {person === "admin" && <TableHead className="text-right">Our Cost</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {prices.map((row) => (
          <TableRow key={row.name}>
            <TableCell className="font-medium">{row.name}</TableCell>
            {layout === "full" && <TableCell>{row.detail}</TableCell>}
            {person !== "visitor" && <TableCell>Sample note</TableCell>}
            <TableCell className="text-right tabular-nums">{row.price}</TableCell>
            {person === "admin" && <TableCell className="text-right tabular-nums">$00</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
