# UI/UX Glossary

How a site **interacts and feels**: layout, spacing, states, and motion. For how it looks, see `glossary-visual-styles.md`.

UI (user interface) is what people see and touch. UX (user experience) is how easy and pleasant it is to get something done.

**To add a term:** copy the last row, keep the table A–Z, and write the last column as something you would actually type to Claude.

## Layout and Spacing

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Above the Fold | What shows before anyone scrolls. | "Above the fold on a phone, show what the business is and one main button." |
| Alignment | Edges of things lining up. | "Align the heading, text and button to the same left edge." |
| Breakpoint | The screen width where the layout changes. | "At the md breakpoint, go from one column to two." |
| Concentric Radius | Nested rounded corners that share a center. Inner radius = outer radius minus the gap between them. | "Use concentric radii: the card is 16px with 8px padding, so the image inside is 8px." |
| Container | The box that limits how wide content gets. | "Keep every section in the same container so the edges match." |
| Density | How much is packed into a space. | "Make this table denser; people compare rows here." |
| Grid | Invisible columns that things line up to. | "Put these on a three-column grid, one column on phones." |
| Gutter | The gap between columns. | "Widen the gutters so the columns read as separate." |
| Hierarchy | The order your eye notices things. | "Fix the hierarchy: price first, name second, details last." |
| Mobile-First | Design the phone layout first, then widen it. | "Build this mobile-first and check it at 375px wide." |
| Optical Alignment | Adjusting by eye because exact centering looks off. | "Optically center the play icon; it looks too far left." |
| Proximity | Close things look related. | "Move the label closer to its field than to the field above." |
| Responsive | The layout adapts to any screen. | "Make this responsive with no sideways scrolling at any width." |
| Spacing Scale | A fixed set of gap sizes used everywhere. | "Use Tailwind's spacing scale only. No one-off pixel values." |
| White Space | Empty room left on purpose. | "Add white space above section headings, not between lines of text." |

## Text

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Kerning | Space between one specific pair of letters. | "The A and V in the logo look too far apart. Fix the kerning." |
| Leading | Space between lines of text (line height). | "Tighten the leading on the headline and loosen it on the paragraphs." |
| Measure | How long a line of text is. | "Keep paragraph measure around 65 characters." |
| Orphan or Widow | A lone word or line stranded at the end or start of a block. | "Use balanced wrapping so the headline does not leave one word alone." |
| Tabular Numbers | Digits that all take the same width. | "Use tabular numbers in the price column so digits line up." |
| Tracking | Space across all letters in a word or line. | "Tighten the tracking slightly on the large headline." |
| Type Scale | A fixed set of text sizes. | "Use four sizes from one type scale across the page." |

## Interaction

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Affordance | A visual hint about what something does. | "Give these cards a clear affordance so people know they open." |
| Call to Action (CTA) | The main thing you want someone to do. | "One primary CTA per section: Book a Tee Time." |
| Disabled State | A control that cannot be used yet. | "Disable Submit while sending, and say why if it stays disabled." |
| Empty State | What shows when there is nothing to show. | "Write an empty state that says what goes here and how to add it." |
| Error State | What shows when something fails. | "Put the error under the field and say how to fix it." |
| Feedback | The site showing it heard you. | "Give feedback within the button when it is clicked." |
| Focus State | The outline on the item a keyboard is on. | "Keep a visible focus state on every link, button and field." |
| Friction | Anything that slows someone down. | "Remove friction from this form: ask only for name, phone and message." |
| Hit Area | The part that responds to a tap, often larger than what you see. | "Give the icon button a 44px hit area without making the icon bigger." |
| Hover State | How something changes under a mouse. | "Add a subtle hover state, and make sure phones do not depend on it." |
| Loading State | What shows while waiting. | "Show a loading state shaped like the real content." |
| Microinteraction | A small response to one action. | "Add a microinteraction when the item saves: the icon fills in." |
| Modal | A window that blocks the page until closed. | "Use a modal only for the delete confirmation." |
| Progressive Disclosure | Showing the basics first and details on request. | "Use progressive disclosure: hide the full rate rules behind See Details." |
| Skeleton | Gray shapes that hold the place of loading content. | "Use a skeleton that matches the final card size." |
| Sticky | Stays on screen while you scroll. | "Make the booking button sticky at the bottom on phones." |
| Toast | A small message that appears, then goes away. | "Show a toast after saving. Do not use one for errors people must fix." |
| User Flow | The steps to finish a task. | "Map the user flow from the home page to a finished booking first." |

## Motion

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Duration | How long a movement lasts. | "Keep menu animations between 150 and 250ms." |
| Easing | How movement speeds up and slows down. | "Use ease-out for things entering, so they arrive softly." |
| Parallax | Layers moving at different speeds on scroll. | "Add very light parallax to the hero photo only." |
| Reduced Motion | A device setting for people who want less movement. | "Respect reduced motion: fade instead of slide." |
| Scroll-Triggered Animation | Something that plays when it scrolls into view. | "Use one scroll-triggered reveal, not one on every section." |
| Shared Element Transition | One item morphing between two views. | "Use a shared element transition from the thumbnail to the full photo." |
| Spring | Movement that acts like a real spring. | "Use a spring with almost no bounce for the drawer." |
| Stagger | Items animating one after another. | "Stagger the list items by about 40ms." |

## Access

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Accessibility (a11y) | People with disabilities can use the site. | "Check accessibility: keyboard, labels, contrast and headings." |
| Alt Text | A written description of an image. | "Write alt text that says what the photo shows. Leave it empty if decorative." |
| Contrast Ratio | How much text stands out from its background. | "Keep body text at 4.5:1 contrast or better." |
| Semantic HTML | Using the right tag for the job, such as a real button. | "Use semantic HTML: buttons for actions, links for pages." |

## My Terms

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| | | |
