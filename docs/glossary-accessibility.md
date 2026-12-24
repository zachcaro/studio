# Accessibility Glossary

What lets **everyone use the site**, including people who cannot see it well, hear it or use a mouse. For the law, see `glossary-legal.md`.

The rulebook is [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/). Aim for level AA. Checked December 24, 2026.

**To add a term:** type `/save-to-studio` and the word. It goes in the table it fits, A–Z, or gets a new heading and table if none fits.

## Check These Yourself (Start Here)

Automatic tools miss many problems. Do these on every new page.

| Test | You Pass When |
|---|---|
| Put the mouse away and press Tab | You can reach and use everything, in order, and always see where you are |
| Zoom the browser to 200%, then 400% | Nothing is cut off and you never scroll sideways |
| Turn on reduced motion in your device settings | Big movement stops and nothing disappears |
| Turn on VoiceOver (Mac, iPhone) or Narrator (Windows) | Buttons, fields and photos make sense by ear |
| Look at the page in gray | You can still tell errors, links and selected items apart |

## Seeing and Hearing

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Alt Text | A written description of an image. | "Write alt text that says what the photo shows. Leave it empty if decorative." |
| Captions | Words on screen for everything said in a video. | "Add captions to this video, and check the names are spelled right." |
| Contrast Ratio | How much text stands out from its background. Body text needs [at least 4.5:1, large text 3:1](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum). | "Keep body text at 4.5:1 or better, in light and dark mode." |
| Non-Text Contrast | The same idea for icons, field borders and chart parts that carry meaning. They need [at least 3:1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast). | "Check that field borders and icons reach 3:1." |
| Reflow | The page fits one column when zoomed in, [down to 320 pixels wide](https://www.w3.org/WAI/WCAG22/Understanding/reflow). | "Test this at 320px. No sideways scrolling." |
| Use of Color | Meaning must not depend on color alone. | "Add an icon or words to the error, not just red." |

## Keyboard and Touch

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Dragging Alternative | A [way to do it without dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements), such as arrow buttons. | "Add previous and next buttons to the carousel." |
| Focus | Which item the keyboard is on right now. | "When the dialog closes, return focus to the button that opened it." |
| Focus Not Obscured | The focused item is [not hidden behind a sticky bar](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum). | "Make sure the sticky header never covers the focused link." |
| Focus Order | The order Tab moves in. It should match how the page reads. | "Tab through this page and fix anything out of order." |
| Focus Ring | The outline that shows where the keyboard is. Never remove it. | "Make the focus ring easy to see on the dark photo." |
| Focus Trap | Keeping Tab inside an open dialog until it closes. A trap with no way out is a bug. | "Keep focus in the dialog, and let Escape close it." |
| Keyboard Access | Everything works without a mouse. | "Make sure I can book using only the keyboard." |
| Skip Link | A hidden first link that jumps past the menu. | "Add a Skip to Content link that shows on focus." |
| Target Size | How big a tap area is. The minimum is [24 by 24 pixels](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum). 44 is kinder on phones. | "Make the main phone buttons 44px tall." |

## Screen Readers and Code

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Accessible Name | What a screen reader calls a button or field. | "Give the icon buttons accessible names." |
| ARIA | Extra code that explains custom parts to screen readers. Real HTML is better when it exists. | "Use a real button instead of a div with ARIA." |
| Heading Order | Headings go down one level at a time, like an outline. | "Fix the heading order. Do not skip from h1 to h3." |
| Label | The visible name tied to a form field. A placeholder is not a label. | "Give every field a visible label." |
| Landmark | A named region, such as header, nav, main and footer. | "Use landmarks so people can jump around the page." |
| Live Region | An area that reads changes out loud. | "Announce the form result to screen readers." |
| Screen Reader | An app that reads the page aloud. | "Explain what a screen reader says on this page." |
| Semantic HTML | Using the right tag for the job, such as a real button. | "Use semantic HTML: buttons for actions, links for pages." |

## Understanding and Comfort

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Accessible Login | Signing in [without a puzzle or memory test](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum). | "Let password managers fill this in, and allow pasting." |
| Error Message | Says what went wrong and how to fix it, next to the field. | "Write errors that say how to fix the problem." |
| Plain Language | Short words and short sentences. | "Rewrite this so a tired person gets it the first time." |
| Reduced Motion | A device setting for people who get sick from movement. | "Respect reduced motion: fade instead of slide." |

## The Rules

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Accessibility (a11y) | People with disabilities can use the site. The number stands for 11 missing letters. | "Check accessibility: keyboard, labels, contrast and headings." |
| Accessibility Overlay | A widget that claims to fix a site automatically. Fix the site itself instead. | "Do not add an overlay. Fix the source." |
| WCAG | The worldwide accessibility standard, with levels A, AA and AAA. | "Check this page against WCAG 2.2 AA and list what fails." |

Run `/impeccable audit` on a page to check what a tool can, then do the five tests above.
