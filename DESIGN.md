# Field notes for Delegate Ops

A business owner should be able to follow a shipment from a cash request to a client’s bill. Let the reader choose another industry or go straight to the software behind the story.

## Page layout

Use the master [logo files](assets/logo/) and IBM Plex across the website, documents and demos. Keep the three bars, open channels and emerald block intact. Follow the [brand guidelines](docs/brand-guidelines.md) for sizes, clear space and editorial boundaries.

- Keep navigation visible. On narrow screens, put the section links below the compact lockup, theme switch and Contact link.
- Lead with what Delegate Ops builds and a question from daily work. Set the question beside a large illustration on sea glass. Place the decision and next action within reach of each other. Let the drawing fill the column without a frame.
- Show four industry choices. Native radios support arrow keys. Each story has four named steps and one counter. Reserve room for the longest passage to keep the controls steady.
- Make the drawing a button. It opens a sample record with an owner, a question and a written status. Escape closes it. Keep it open across steps so readers can compare decisions.
- Link each example to its project. Put the industry and purpose in the closed summary. Put implementation details and limits inside, with the disclosure before each demo link. Separate the college project from commercial work.
- Group services by task. Distinguish client responsibilities from maintenance. Close with the founder and a verified email reveal. Keep the same navigation choices on the error page where applicable.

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

## Typography and motion

Use self-hosted IBM Plex Sans at 400, 600 and 700. Set body text at 17–20px with 1.55 line spacing. Cap prose at 68 characters per line where possible. Use IBM Plex Mono for the step count and record annotations. Use tabular figures.

Move the truck, scanner, car lift or crane only when the reader changes steps. Show the final state immediately under reduced motion. Do not autoplay. With scripting disabled, expose every passage in reading order. Keep direct links to steps and project summaries stable.

## Release checks

Check 320px, tablet and desktop layouts. Test both themes, keyboard focus, text zoom, print and reduced motion. Aim for 44px controls, 4.5:1 for body copy and 3:1 for focus against its surroundings. Avoid pure white, near-white glare, black, yellowed paper, gradients, decorative blur, glows and uppercase labels above headings.
