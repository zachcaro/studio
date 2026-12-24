"use client"

import { ArrowRightIcon, BoldIcon, CheckIcon, ChevronsUpDownIcon, FileTextIcon, HomeIcon, ItalicIcon, SettingsIcon, UsersIcon, XIcon } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Toggle } from "@/components/ui/toggle"
import { Trace, TraceLine, TraceTitle } from "@/components/ui/trace"

import { Demo, Group } from "./parts"

const towns = ["Farragut", "Knoxville", "Maryville", "Oak Ridge", "Sevierville"]
const times = [
  { value: "am", label: "Morning" },
  { value: "pm", label: "Afternoon" },
]
const chart = {
  online: { label: "Online", color: "var(--chart-2)" },
  phone: { label: "Phone", color: "var(--chart-1)" },
}
const sales = [
  { month: "May", online: 42, phone: 24 },
  { month: "Jun", online: 61, phone: 30 },
  { month: "Jul", online: 74, phone: 28 },
  { month: "Aug", online: 58, phone: 21 },
]
const rates = [
  { day: "Weekday", nine: "$28", eighteen: "$48" },
  { day: "Weekend", nine: "$36", eighteen: "$62" },
]

/** The rest of shadcn, so every component can be restyled and checked in one place. */
export function MoreDemos() {
  return (
    <>
      <Group title="More Forms" note="Less common ways to collect information.">
        <Demo name="Select and Combobox">
          <Select items={times} defaultValue="am">
            <SelectTrigger aria-label="Time" className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Time</SelectLabel>
                {times.map((time) => (
                  <SelectItem key={time.value} value={time.value}>
                    {time.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Combobox items={towns}>
            <ComboboxInput aria-label="Town" placeholder="Search towns" className="w-48" />
            <ComboboxContent>
              <ComboboxEmpty>No towns found.</ComboboxEmpty>
              <ComboboxList>
                {(town: string) => (
                  <ComboboxItem key={town} value={town}>
                    {town}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Demo>
        <Demo name="Input OTP and Toggle">
          <InputOTP maxLength={4} aria-label="Code">
            <InputOTPGroup>
              {[0, 1, 2, 3].map((slot) => (
                <InputOTPSlot key={slot} index={slot} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <Toggle aria-label="Bold" defaultPressed>
            <BoldIcon />
          </Toggle>
          <Toggle aria-label="Italic" variant="outline">
            <ItalicIcon />
          </Toggle>
        </Demo>
        <Demo name="Questionnaire">
          <Questionnaire className="max-w-md">
            <QuestionnaireProgress />
            <QuestionnaireItem name="holes">
              <QuestionnaireTitle>How Many Holes?</QuestionnaireTitle>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="9">9 Holes</QuestionnaireChoice>
                <QuestionnaireChoice value="18">18 Holes</QuestionnaireChoice>
              </QuestionnaireChoices>
            </QuestionnaireItem>
            <QuestionnaireActions>
              <QuestionnaireNext>Next</QuestionnaireNext>
              <QuestionnaireSubmit>Send</QuestionnaireSubmit>
            </QuestionnaireActions>
          </Questionnaire>
        </Demo>
      </Group>

      <Group title="More Menus" note="Menus, and panels that slide or pop open.">
        <Demo name="Navigation Menu and Menubar">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-56">
                    <NavigationMenuLink href="#installed">North Course</NavigationMenuLink>
                    <NavigationMenuLink href="#installed">South Course</NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>New</MenubarItem>
                <MenubarItem>Open</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Undo</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Demo>
        <Demo name="Command">
          {/* An open Command scrolls the page to itself, so it waits behind a button. */}
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Open Command</PopoverTrigger>
            <PopoverContent className="p-0">
              <Command>
                <CommandInput placeholder="Type to search" />
                <CommandList>
                  <CommandEmpty>Nothing found.</CommandEmpty>
                  <CommandGroup heading="Pages">
                    <CommandItem>
                      <HomeIcon /> Home <CommandShortcut>H</CommandShortcut>
                    </CommandItem>
                    <CommandItem>
                      <SettingsIcon /> Settings <CommandShortcut>S</CommandShortcut>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </Demo>
        <Demo name="Drawer, Hover Card, Context Menu and Collapsible">
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" />}>Drawer</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Drawer</DrawerTitle>
                <DrawerDescription>Slides up from the bottom. Good on phones.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
          <HoverCard>
            <HoverCardTrigger render={<Button variant="outline" />}>Hover Card</HoverCardTrigger>
            <HoverCardContent>A preview that opens on hover.</HoverCardContent>
          </HoverCard>
          <ContextMenu>
            <ContextMenuTrigger className="rounded-md border border-dashed px-3 py-1.5 text-sm">Right Click Here</ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>Copy</ContextMenuItem>
              <ContextMenuItem>Paste</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
          <Collapsible>
            <CollapsibleTrigger render={<Button variant="ghost" />}>
              Collapsible <ChevronsUpDownIcon />
            </CollapsibleTrigger>
            <CollapsibleContent className="px-2.5 py-2 text-sm">Hidden until opened.</CollapsibleContent>
          </Collapsible>
        </Demo>
        <Demo name="Sidebar">
          <SidebarProvider className="min-h-0 w-auto overflow-hidden rounded-(--card-radius) border">
            <Sidebar collapsible="none" className="h-52">
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Club</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive>
                        <HomeIcon /> Home
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <UsersIcon /> Members
                      </SidebarMenuButton>
                      <SidebarMenuBadge>12</SidebarMenuBadge>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
          </SidebarProvider>
        </Demo>
      </Group>

      <Group title="More Content" note="Data, lists, media and layout.">
        <Demo name="Table">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead className="text-right">9 Holes</TableHead>
                <TableHead className="text-right">18 Holes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rates.map((rate) => (
                <TableRow key={rate.day}>
                  <TableCell>{rate.day}</TableCell>
                  <TableCell className="text-right tabular-nums">{rate.nine}</TableCell>
                  <TableCell className="text-right tabular-nums">{rate.eighteen}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Carts are included.</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Demo>
        <Demo name="Chart">
          <ChartContainer config={chart} className="h-56 w-full">
            <BarChart data={sales} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="online" fill="var(--color-online)" radius={4} />
              <Bar dataKey="phone" fill="var(--color-phone)" radius={4} />
            </BarChart>
          </ChartContainer>
        </Demo>
        <Demo name="Item">
          <ItemGroup className="w-full max-w-md">
            <Item variant="outline">
              <ItemMedia variant="icon">
                <FileTextIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Item</ItemTitle>
                <ItemDescription>One row in a list.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="icon-sm" variant="ghost" aria-label="Open Item">
                  <ArrowRightIcon />
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </Demo>
        <Demo name="Carousel">
          <Carousel className="mx-12 w-full max-w-xs" aria-label="Sample slides">
            <CarouselContent>
              {[1, 2, 3].map((slide) => (
                <CarouselItem key={slide}>
                  <AspectRatio ratio={16 / 9} className="grid place-items-center rounded-(--card-radius) bg-muted">
                    Slide {slide}
                  </AspectRatio>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Demo>
        <Demo name="Resizable and Scroll Area">
          <ResizablePanelGroup orientation="horizontal" className="h-32 w-full max-w-lg rounded-(--box-radius) border text-sm">
            <ResizablePanel defaultSize="50%" className="grid place-items-center">
              Drag the Line
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize Panels" />
            <ResizablePanel defaultSize="50%">
              <ScrollArea className="h-32">
                {towns.concat(towns.map((town) => `${town} North`)).map((town) => (
                  <div key={town}>
                    <p className="px-3 py-2">{town}</p>
                    <Separator />
                  </div>
                ))}
              </ScrollArea>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Demo>
        <Demo name="Code Block">
          <CodeBlock className="max-w-md">
            <CodeBlockHeader>
              <CodeBlockTitle>Terminal</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value="npm run dev" />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent>npm run dev</CodeBlockContent>
          </CodeBlock>
        </Demo>
      </Group>

      <Group title="Chat" note="Only for sites with an assistant or live messages.">
        <Demo name="Marker, Message, Bubble and Message Scroller">
          <MessageScrollerProvider>
            <div className="h-56 w-full max-w-md rounded-(--card-radius) border">
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent className="p-4">
                    <Marker variant="separator">
                      <MarkerContent>Today</MarkerContent>
                    </Marker>
                    <MessageScrollerItem messageId="one">
                      <Message align="end">
                        <MessageContent>
                          <Bubble>
                            <BubbleContent>Are carts included?</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                    <MessageScrollerItem messageId="two">
                      <Message>
                        <MessageAvatar>
                          <Avatar>
                            <AvatarFallback>PS</AvatarFallback>
                          </Avatar>
                        </MessageAvatar>
                        <MessageContent>
                          <Bubble variant="secondary">
                            <BubbleContent>Yes, with every round.</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            </div>
          </MessageScrollerProvider>
        </Demo>
        <Demo name="Attachment and Trace">
          <Attachment>
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>scorecard.pdf</AttachmentTitle>
              <AttachmentDescription>240 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove Scorecard">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Trace className="w-auto">
            <TraceLine>
              <CheckIcon className="size-4" />
              <TraceTitle>Checked Tee Times</TraceTitle>
            </TraceLine>
          </Trace>
        </Demo>
      </Group>
    </>
  )
}
