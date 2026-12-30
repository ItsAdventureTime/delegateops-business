# Field notes for Delegate Ops

A business owner should be able to follow a shipment from a cash request to a client’s bill. Let the reader choose another industry or go straight to the software behind the story.

## Page layout

Use the master [logo files](assets/logo/) and IBM Plex across the website, documents and demos. Keep the three bars, open channels and emerald block intact. Follow the [brand guidelines](docs/brand-guidelines.md) for sizes, clear space and editorial boundaries.

- Keep the main links within reach and underline the current section. On phones, put the links in Menu and keep Contact visible. At short viewport heights, let the header and drawing scroll away to leave room for the text.
- Lead with what Delegate Ops builds and a question from daily work. Set the question beside a large illustration on sea glass. Place the decision and next action within reach of each other. Let the drawing fill the column without a frame.
- Show four industry links. The selected story has four passages in reading order. Give each one a step count and a question that leads down the page. The final link opens the matching project.
- Keep the drawing beside the passages on desktop and above them on phones. Put four named stops below it so readers can move in either direction. Make the drawing a button. It opens a sample record with an owner, a question and a written status. Escape closes it. Keep it open across steps so readers can compare decisions.
- Link each example to its project. Put the industry and purpose in the closed summary. Put implementation details and limits inside, with the disclosure before each demo link. Separate the college project from commercial work.
- End each section with a link to the next one. Group services by task. Distinguish client responsibilities from maintenance. Close with the founder and a verified email reveal. Keep the same navigation choices on the error page where applicable.

## Screen palette

[tokens/field-notes.css](tokens/field-notes.css) supplies the public website and [brand bible](docs/brand-bible.html). Ratios below compare text against the page in each theme. Test other pairings separately. Dividers carry no information on their own.

| Role | Light | Dark | Contrast on page, light / dark |
| --- | --- | --- | --- |
| Paper | `#EDF3F3` | `#0C1E29` | — |
| Sheet | `#F4F7F6` | `#142E3A` | — |
| Sea glass | `#C4EFE1` | `#103F40` | — |
| Ink | `#0F172A` | `#E3F2F3` | 15.91 / 14.81 |
| Pencil | `#3D5260` | `#BBD0D6` | 7.27 / 10.63 |
| Slate | `#0F172A` | `#DCE2EA` | 15.91 / 13.06 |
| Emerald | `#065F46` | `#34D399` | 6.85 / 8.86 |
| On emerald | `#F4F7F6` | `#0C1E29` | — |
| Cobalt | `#2045BF` | `#A7C7FF` | 7.02 / 9.94 |
| On cobalt | `#F4F7F6` | `#0C1E29` | — |
| Focus | `#6724B0` | `#F5BDFF` | 7.62 / 11.03 |
| Rule | `#ABC0C3` | `#42606A` | — |
| Approved | `#065F46` | `#68EFBD` | 6.85 / 11.89 |
| Review | `#794000` | `#FFCF78` | 7.35 / 11.71 |
| Revision | `#9B2536` | `#FFA7B0` | 6.90 / 9.25 |
| Demo | `#2045BF` | `#A7C7FF` | 7.02 / 9.94 |

The dark project index uses the dark palette in either screen theme. Underline links in prose. Reserve violet for keyboard focus. Pair action fills with their matching foreground. Leave space between a control and its focus outline. Use the system theme until the reader picks one.

## Typography

Use one self-hosted IBM Plex Sans variable font at 400, 600 and 700. Use the regular weight of IBM Plex Mono for annotations. Set body text at 17–20px with 1.55 line spacing. Cap prose at 68 characters per line where possible. Use tabular figures for the step count.

## How a story moves

As readers reach Approval, the gate lifts and the truck moves forward. A check appears on the cargo label. The receipt and bill join it at the next two stops. In the other stories, the scanner, workshop lift and crane show what changes.

Readers can scroll, follow the next question or choose a stop. The line below the drawing marks their progress through the story. The line under the header tracks the whole page in browsers that support scroll timelines. Keep both clear of keyboard focus.

- Give the equipment 550ms to settle. Use 340ms for the step marker and 240ms or less for content changes. A reader can interrupt any transition.
- The drawings have depth. As the reader moves through the story, the road moves farther than the hills. Near Contact, the ship passes the quay as the harbor comes into view. Keep the copy and controls out of these layers.
- An open record stays open across steps. Its title, owner, review question and status must make sense without the drawing. Escape returns to the drawing.
- Honor the device’s reduced-motion setting. Otherwise, let readers turn motion off above the story. Keep every state legible with the transitions removed.
- Keep the four steps in reading order without JavaScript. Check direct links in both directions between steps and projects.

Follow [W3C guidance on in-page navigation](https://www.w3.org/WAI/tutorials/page-structure/in-page-navigation/) for jump links. Check [focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) under the header. [Chrome’s guide to scroll-driven stories](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling) explains the animation technique.

The [Chrome guide to parallax](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/parallax-scroll-effects) covers the layering technique. The [W3C guidance on interaction animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) explains why readers need a way to turn it off.

## Release checks

Keep the opening question and controls in place while the page loads. Follow the [rendering checks](docs/performance.md) when changing fonts, illustrations or styles.

Check 320px, tablet and desktop layouts. Test both themes, keyboard focus, text zoom, print and reduced motion. Aim for 44px controls, 4.5:1 for body copy and 3:1 for focus against its surroundings. Avoid pure white, near-white glare, black, yellowed paper, gradients, decorative blur, glows and uppercase labels above headings.
