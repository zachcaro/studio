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
import { ContactForm } from "@/components/contact-form"
import { PriceTable } from "@/components/price-table"

const services = [
  { title: "First Service", text: "Say what it is and who it helps in one line." },
  { title: "Second Service", text: "Keep all three about the same length." },
  { title: "Third Service", text: "Swap these cards for photos when you have them." },
]

const questions = [
  { q: "Where Do You Work?", a: "List the towns or areas the business covers." },
  { q: "How Do I Book?", a: "Give the fastest way first, then the backup." },
  { q: "What Does It Cost?", a: "Give a starting price or a typical range." },
]

export default function SamplePage() {
  return (
    <div className="mx-auto max-w-page px-gutter">
      <section className="py-section">
        <h1 className="heading-1 max-w-2xl text-balance">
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

      <section aria-labelledby="services" className="border-t py-section">
        <h2 id="services" className="heading-2">
          Services
        </h2>
        <div className="mt-6 grid gap-group md:grid-cols-3">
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

      <section id="prices" aria-labelledby="prices-title" className="border-t py-section">
        <h2 id="prices-title" className="heading-2">
          Prices
        </h2>
        <PriceTable />
      </section>

      <section
        id="contact"
        aria-label="Questions and contact"
        className="grid gap-12 border-t py-section md:grid-cols-2"
      >
        <div>
          <h2 className="heading-2">Common Questions</h2>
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
