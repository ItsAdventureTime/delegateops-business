# Through line

One job travels on one line. A business owner picks an industry, reads a question and rides the line through four decisions to the record that answers it. The same line then leads to the project, the services, the process and the contact options.

The look comes from station signs and transit maps. Large type names the place, a thick colored line shows the way, and a ringed circle marks each stop.

## Color

[tokens/through-line.css](tokens/through-line.css) supplies the website and the [brand bible](docs/brand-bible.html). Each industry owns one color. The selected industry colors the route, the buttons, the current header link, the approval block in the logo and the whole Process section.

A line color names an industry and never a status. Approved, Pending review and Needs revision are always written out, each with its own shape.

| Role | Light | Dark | Contrast on page, light / dark |
| --- | --- | --- | --- |
| Platform, the page | `#D9E1E3` | `#16212B` | |
| Enamel, notes and job markers | `#E6ECEC` | `#202E3A` | |
| Shade, hover | `#C9D4D8` | `#2A3B49` | |
| Ink, text and station rings | `#13203A` | `#E6ECEC` | 12.22 / 13.66 |
| Slate, supporting text | `#3A475F` | `#BCCAD2` | 7.05 / 9.73 |
| Text on any line | `#EAF0F1` | `#101A24` | 5.27 or more on light lines, 8.54 or more on dark ones |
| Logistics | `#1C3FB7` | `#93B4FF` | 6.48 on light |
| Medical supplies | `#0A5A43` | `#66CFA6` | 6.19 on light |
| Auto repair | `#B92E0E` | `#FFA07F` | 4.57 on light |
| Construction | `#7A2A78` | `#E3A8E1` | 6.51 on light |

Every line color reaches at least 4.5:1 on the page and on enamel in both themes. On the light shade, auto repair drops to 4:1, so write nothing in a line color there. [colors.test.ts](tests/colors.test.ts) checks each pair. Keyboard focus uses ink, or the on-line color inside a colored panel.

Start with the device theme. The header lets readers choose Light or Dark and go back to Use device theme. Leave out pure white, near-white glare, pure black, yellowed paper, gradients, glows, decorative blur, one-sided bars on rounded cards and uppercase labels above headings.

## Type

Sofia Sans sets every word. It was designed for the city of Sofia in Bulgaria, and its sturdy capitals hold up at sign size. One variable file covers the weights.

| Use | Weight | Size |
| --- | ---: | --- |
| Opening question | 900 | Fills the space beside the industry signs, up to 180px |
| Section titles | 900 | 46 to 116px |
| Step titles | 900 | 40 to 84px |
| Service names | 900 | 28 to 60px |
| Buttons, stop names, record status | 800 | 17 to 28px |
| Reading text | 400 | 18 to 22px, up to 60 characters per line |

Break the question where a reader would pause. The closing phrase starts a new line. Amounts and counts use tabular figures.

## Layout

- **The line starts at the left edge.** It runs under the question through the first three stops, passes the fourth and bends 45 degrees into its column. The other three lines run beside it at a quarter of the width.
- **Each stop has one decision.** The text sits on the left and the record on the right. Above the record, the stop’s name leads to its ring on the line. Stops already passed show a tick. A round marker holding the truck, medical bag, car or crane stays beside the step being read.
- **Each project is a band in its line color.** A line ends at its own band, and the remaining lines pass on the right until they reach theirs. Iron District uses ink because it’s a classroom project and belongs to no line.
- **The selected line turns down the left edge at its project.** It crosses the bands after it with a thin gap on each side. Services branch off it. Process fills the full width. At Contact all four lines meet at one station and the contact options start there.
- **Below 66rem only the selected line stays.** It runs down the right side of the stories. The industry signs become a two-by-two grid and the stop names alternate above and below the line.
- **Keep the theme selector at the top right.** The header holds Stories, Projects, Services, Process and About. On phones those links stay at the top while the logo scrolls away. Clear the current link at Contact, which readers reach through **Tell me about your project**.
- **Keep one 48px arrow in the lower right.** It changes direction in place and keeps keyboard focus.

Use the [original logo artwork](assets/logo/) and its open gaps. On screen, the approval block takes the selected line color. See the [brand guidelines](docs/brand-guidelines.md) for sizes and clear space.

## Motion

| Moment | What moves | Time |
| --- | --- | --- |
| Arrival | The line draws along, around the bend and down. The stops open behind it. | 0.8s |
| Choosing an industry | The new line draws itself to its own column while the page changes color. The question rises into place. | 0.7s |
| Scrolling a story | The record moves a little faster than the text beside it. The next stop takes the filled ring. | Follows the scroll |
| Reaching Projects or Contact | The bands and lines pull in from the left at different distances. | Follows the scroll |
| Reaching About | The five pieces of the mark close up into the original logo. | Follows the scroll |
| Opening a panel | The plus turns into a minus and the panel grows. | 0.35s |

Apart from the question of a newly chosen industry, no text waits for an animation. A focused record or project holds still. The **Motion** switch and the device’s reduced motion setting both show the final state at once, as [W3C recommends](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

[motion.css](src/styles/motion.css) holds every animation and [site.css](src/styles/site.css) holds the finished state, so the page works without the first file. Scroll effects use [CSS view timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline). A browser without them shows the finished layout. Each scroll animation has a duration of 1ms because Firefox ignores one with no duration.

## Release checks

Check 320px, 1024px and a wide screen in all four stories, with both themes, keyboard focus, 200% zoom, print, reduced motion and JavaScript off. Aim for 44px controls, 4.5:1 for text and 3:1 for focus rings. Then follow the [performance checks](docs/performance.md).
