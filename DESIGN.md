# Scale model

Visitors see the work before they read about it. Each business on the homepage is a scale model. The camera moves through it while one green job travels from the first request to the bill.

The look comes from an architect’s model photographed from above. By day it stands on pale platinum. At night the same model sits on dark navy with its windows lit.

## Color

[tokens/scale-model.css](tokens/scale-model.css) supplies the website and the [brand bible](docs/brand-bible.html). Navy, platinum and steel carry the page. Green is the only accent and comes from the approval block in the logo. It marks the job being followed, the figure that matters and the next action.

| Role | Light | Dark | Contrast on page, light / dark |
| --- | --- | --- | --- |
| Floor, the page | `#E4E8EC` | `#131C2B` | |
| Panel, records and notes | `#F1F3F5` | `#1E2A3C` | |
| Edge, borders and hover | `#D3DAE1` | `#2A384D` | |
| Navy, text and tags | `#0F172A` | `#E8EDF2` | 14.50 / 14.51 |
| Steel, supporting text | `#3A4658` | `#B6C2D0` | 7.76 / 9.45 |
| Green, the job and the action | `#065F46` | `#4FC79A` | 6.24 / 8.11 |
| Text on green | `#EEF4F2` | `#0C1A17` | 6.90 / 8.48 on green |

[colors.test.ts](tests/colors.test.ts) checks each pair. It also checks that the floor of every model has the same color as the page, because the pictures have no frame.

Approved, Pending review and Needs revision are always written out, each with its own shape. Color never carries a status alone.

Start with the device theme. The header lets readers choose Light or Dark and go back to Use device theme. Leave out pure white, near-white glare, pure black, yellowed paper, gradients, glows, decorative blur, one-sided bars on rounded cards and uppercase labels above headings.

## The models

Four places and nine small objects come from one set of parts in [scripts/scenes](scripts/scenes/). A small [three.js](https://threejs.org/) scene renders each one from the same angle. The site ships the finished pictures, so visitors never download the 3D code.

| Place | The job that moves | Four stops |
| --- | --- | --- |
| Port | Truck with a container | Budget, Approval, Receipts, Billing |
| Medical warehouse | Forklift with a box | Purchase, Inspection, Hold, Dispatch |
| Repair shop | Car | Intake, Estimate, Extra work, Pickup |
| Building site | Load on the crane | Budget, Progress, Changes, Claim |

- **Show what happens at work.** A new object needs to explain a service, a step or a project. Leave out anything that only fills space.
- **Keep the job green.** People may wear green too. Buildings, vehicles and equipment stay white, steel or navy.
- **Render both themes.** The night version has its own colors and lit windows.
- **Write sample figures for sample records.** The amounts, lot numbers and dates on the page are made up, and each record says it’s an example.

[How to render a scene](docs/maintenance.md#render-the-models)

## Type

Sofia Sans sets every word. It was designed for the city of Sofia in Bulgaria. One variable file covers the weights.

| Use | Weight | Size |
| --- | ---: | --- |
| Opening headline | 800 | 40 to 92px |
| Section titles | 800 | 40 to 84px |
| Step titles | 800 | 32 to 52px |
| Buttons, labels and links | 600 to 800 | 17 to 28px |
| Reading text | 400 | 18 to 21px, up to 60 characters per line |

Amounts and counts use tabular figures.

## Layout

- **The model fills the first screen.** The headline and **Follow a sample job** stand on its open ground. Four business names sit at the lower left and the sample record at the lower right.
- **Each step has one place and one record.** The text and the record pass on the left. The model stays on the right, with a tag pointing at the job and the four step names below it.
- **The third step has a decision to try.** Add a missing receipt, pick another lot or approve a change. The record updates on the page. **Undo** puts it back, and nothing is saved or sent.
- **Projects show a close-up and a record.** Each one has its own small model, different from the view in its story. On a wide screen the model fills one side up to the edge, and the name, the example record and **See what I built** fill the other. The two change sides from one project to the next. On a phone the model comes first at full width, and nothing covers it. Services have an object each.
- **Live demos show a real screen.** Crop it so that it holds only sample data, and leave out the client’s name and logo.
- **Process uses the night colors in both themes.** It separates how the system runs from what it does. Three small models divide the seven steps into mapping, building and handover.
- **Below 66rem the model stays in the upper part of the screen** and the text passes below it.
- **Fill a large window with content before adding space.** A screen of Projects holds the model, the name, the record, its question and the button. [Nielsen Norman Group’s study of spread-out pages](https://www.nngroup.com/articles/content-dispersion/) explains why. Section padding stops at 5.5rem.
- **Large windows get larger type.** Above 1440px the base size grows from 16px to at most 24px, and buttons, records and spacing grow with it. The window height limits the growth, so the first view still fits. Side margins stay at 4.5% of the width up to about 3400px.
- **Keep the theme selector at the top right.** The header holds Stories, Projects, Services, Process and About. On phones those links stay at the top while the logo scrolls away. Clear the current link at Contact, which readers reach through **Tell me about your project**.
- **Keep one arrow in the lower right.** It points down until the visitor reaches the end of the page. Then it points up, and it keeps pointing up while they scroll, until they are back at the top. It keeps keyboard focus, and it stays in view at both ends of the page. Project pages have the same arrow. The footer has no second link for this.

Use the [original logo artwork](assets/logo/) and its open gaps. See the [brand guidelines](docs/brand-guidelines.md) for sizes and clear space.

## Motion

| Moment | What moves | Time |
| --- | --- | --- |
| Arrival | The job drives to its first stop. | 1.5s |
| Reaching a step | The camera travels to the next place and the job follows. | 1.1s and 1.7s |
| Choosing another business | The new model slides into view. | 0.6s |
| Pointing at a project | The camera moves in. | 0.9s |
| Reaching Services or Contact | Objects rise into place, and three finished jobs drive up. | Follows the scroll |
| Reaching About | The five pieces of the mark close up into the original logo. | Follows the scroll |
| Opening a panel | The plus turns into a minus and the panel grows. | 0.35s |

Only pictures move with the scroll. Text and controls hold still. The **Motion** switch and the device’s reduced motion setting both show the final state at once, as [W3C recommends](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

[motion.css](src/styles/motion.css) holds every animation and [site.css](src/styles/site.css) holds the finished state, so the page works without the first file. Scroll effects use [CSS view timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline). A browser without them shows the finished layout. Each scroll animation has a duration of 1ms because Firefox ignores one with no duration.

## Release checks

Check 320px, 1024px and a wide screen in all four stories, with both themes, keyboard focus, 200% zoom, print, reduced motion and JavaScript off. Go to the end of the page and back with the arrow. Aim for 44px controls, 4.5:1 for text and 3:1 for focus rings. Then follow the [performance checks](docs/performance.md).
