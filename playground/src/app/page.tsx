import Link from "next/link"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ContactForm } from "@/components/contact-form"

const services = [
  { title: "First Service", text: "Say what it is and who it helps in one line." },
  { title: "Second Service", text: "Keep all three about the same length." },
  { title: "Third Service", text: "Swap these cards for photos when you have them." },
]

const prices = [
  { name: "Small Job", detail: "What is included", price: "$00" },
  { name: "Medium Job", detail: "What is included", price: "$00" },
  { name: "Large Job", detail: "What is included", price: "$00" },
]

const questions = [
  { q: "Where Do You Work?", a: "List the towns or areas the business covers." },
  { q: "How Do I Book?", a: "Give the fastest way first, then the backup." },
  { q: "What Does It Cost?", a: "Give a starting price or a typical range." },
]

export default function SamplePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="py-16 sm:py-24">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Say What the Business Does and Where
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
          One sentence on why someone should pick this business over the next one.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#contact" className={buttonVariants({ size: "lg" })}>
            Get a Quote
          </Link>
          <Link href="#prices" className={buttonVariants({ size: "lg", variant: "outline" })}>
            See Prices
          </Link>
        </div>
      </section>

      <section aria-labelledby="services" className="border-t py-16">
        <h2 id="services" className="text-2xl font-semibold tracking-tight">
          Services
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="prices" aria-labelledby="prices-title" className="border-t py-16">
        <h2 id="prices-title" className="text-2xl font-semibold tracking-tight">
          Prices
        </h2>
        <Table className="mt-6">
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Included</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prices.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell>{row.detail}</TableCell>
                <TableCell className="text-right tabular-nums">{row.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section
        id="contact"
        aria-label="Questions and contact"
        className="grid gap-12 border-t py-16 md:grid-cols-2"
      >
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Common Questions</h2>
          <Accordion className="mt-4">
            {questions.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
            <CardDescription>This form is a demo and sends nothing.</CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
