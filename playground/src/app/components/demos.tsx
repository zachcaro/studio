"use client"

import { Suspense, type ReactNode } from "react"
import { CalendarIcon, SearchIcon } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

function Group({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="grid gap-6 border-t py-10 md:grid-cols-[14rem_1fr]">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      </div>
      <div className="grid min-w-0 gap-8">{children}</div>
    </section>
  )
}

function Demo({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-3 text-sm font-medium text-muted-foreground">{name}</h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Demos() {
  return (
    <div className="mt-10">
      <Group title="Buttons" note="Things people press.">
        <Demo name="Button">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button disabled>
            <Spinner /> Saving
          </Button>
        </Demo>
        <Demo name="Button Group">
          <ButtonGroup>
            <Button variant="outline">Day</Button>
            <Button variant="outline">Week</Button>
            <Button variant="outline">Month</Button>
          </ButtonGroup>
        </Demo>
        <Demo name="Toggle Group">
          <ToggleGroup defaultValue={["left"]} aria-label="Text alignment">
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
        </Demo>
      </Group>

      <Group title="Forms" note="Ways to collect information.">
        <FieldGroup className="max-w-md">
          <Field>
            <FieldLabel htmlFor="demo-email">Input</FieldLabel>
            <Input id="demo-email" type="email" placeholder="name@example.com" />
            <FieldDescription>Help text goes under the field.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-search">Input Group</FieldLabel>
            <InputGroup>
              <InputGroupInput id="demo-search" placeholder="Search" />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-select">Native Select</FieldLabel>
            <NativeSelect id="demo-select">
              <NativeSelectOption>Morning</NativeSelectOption>
              <NativeSelectOption>Afternoon</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-notes">Textarea</FieldLabel>
            <Textarea id="demo-notes" rows={3} />
          </Field>
        </FieldGroup>
        <Demo name="Checkbox, Radio Group and Switch">
          <Label>
            <Checkbox defaultChecked /> Checkbox
          </Label>
          <RadioGroup defaultValue="9" aria-label="Holes" className="flex w-auto gap-4">
            <Label>
              <RadioGroupItem value="9" /> 9 Holes
            </Label>
            <Label>
              <RadioGroupItem value="18" /> 18 Holes
            </Label>
          </RadioGroup>
          <Label>
            <Switch /> Switch
          </Label>
        </Demo>
        <Demo name="Slider">
          <Slider defaultValue={[40]} aria-label="Amount" className="max-w-md" />
        </Demo>
        <Demo name="Calendar">
          {/* Calendar reads today's date, so Next.js needs it inside Suspense. */}
          <Suspense fallback={<Skeleton className="h-72 w-60" />}>
            <Calendar mode="single" className="rounded-lg border" />
          </Suspense>
        </Demo>
      </Group>

      <Group title="Overlays" note="Things that open on top of the page.">
        <Demo name="Dialog, Alert Dialog, Sheet, Popover, Dropdown Menu and Tooltip">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog</DialogTitle>
                <DialogDescription>Use this for one short task.</DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>Alert Dialog</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete This Item?</AlertDialogTitle>
                <AlertDialogDescription>Use this when an action cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep It</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Sheet</SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Sheet</SheetTitle>
                <SheetDescription>Slides in from the side. Good for phone menus.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Popover</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Popover</PopoverTitle>
                <PopoverDescription>A small panel attached to a button.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Dropdown Menu</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Tooltip</TooltipTrigger>
            <TooltipContent>Appears on hover or focus</TooltipContent>
          </Tooltip>
        </Demo>
      </Group>

      <Group title="Navigation" note="Ways to move around.">
        <Demo name="Tabs">
          <Tabs defaultValue="rates" className="w-full max-w-md">
            <TabsList>
              <TabsTrigger value="rates">Rates</TabsTrigger>
              <TabsTrigger value="hours">Hours</TabsTrigger>
            </TabsList>
            <TabsContent value="rates">Rates would go here.</TabsContent>
            <TabsContent value="hours">Hours would go here.</TabsContent>
          </Tabs>
        </Demo>
        <Demo name="Breadcrumb">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Sample Page</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Components</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Demo>
        <Demo name="Pagination">
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              {[1, 2, 3].map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink href="#installed" isActive={page === 1}>
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
            </PaginationContent>
          </Pagination>
        </Demo>
      </Group>

      <Group title="Content" note="Ways to show information.">
        <Demo name="Card">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Card</CardTitle>
              <CardDescription>Groups things that belong together.</CardDescription>
            </CardHeader>
            <CardContent>Body text goes here.</CardContent>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
        </Demo>
        <Demo name="Accordion">
          <Accordion className="w-full max-w-md">
            <AccordionItem value="one">
              <AccordionTrigger>First Question</AccordionTrigger>
              <AccordionContent>First answer.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="two">
              <AccordionTrigger>Second Question</AccordionTrigger>
              <AccordionContent>Second answer.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Demo>
        <Demo name="Badge, Avatar and Kbd">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Avatar>
            <AvatarFallback>ZC</AvatarFallback>
          </Avatar>
          <Kbd>Esc</Kbd>
        </Demo>
      </Group>

      <Group title="Feedback" note="Ways to say what is happening.">
        <Demo name="Toast">
          <Button variant="outline" onClick={() => toast.add({ title: "Saved", description: "Your change is live." })}>
            Show Toast
          </Button>
        </Demo>
        <Demo name="Alert">
          <Alert className="max-w-md">
            <AlertTitle>Alert</AlertTitle>
            <AlertDescription>Stays on the page until the problem is fixed.</AlertDescription>
          </Alert>
        </Demo>
        <Demo name="Progress">
          <Progress value={60} className="w-full max-w-md">
            <ProgressLabel>Uploading</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Demo>
        <Demo name="Skeleton">
          <div className="grid w-full max-w-sm gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </Demo>
        <Demo name="Empty">
          <Empty className="max-w-md border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CalendarIcon />
              </EmptyMedia>
              <EmptyTitle>No Bookings Yet</EmptyTitle>
              <EmptyDescription>Say what will show up here and how to add it.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Demo>
      </Group>
    </div>
  )
}
