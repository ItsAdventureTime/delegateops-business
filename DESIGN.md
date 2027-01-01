# Field notes for Delegate Ops

A business owner should be able to follow a shipment from a cash request to a client’s bill. Let the reader choose another industry or go straight to the software behind the story.

## Page layout

Use the master [logo files](assets/logo/) wherever the name and mark appear together. Keep the original lettering, three bars and open channels. On the website, the approval block follows the story accent. See the [brand guidelines](docs/brand-guidelines.md) for sizes and clear space.

- Keep the theme selector at the right edge of the header. On phones, put Stories, Projects, Services, Process and About in a row below the logo and theme selector. Let the header scroll away on short screens so the story has room.
- Underline the current section. Clear the underline at Contact and the footer. Readers can reach Contact through **Tell me about your project** in About or by using the page arrow.
- Keep the record beside the text on landscape phones. On short portrait screens, shrink the drawing. When there’s too little room for both, show the record inside its chapter.
- Keep one 46px button in the lower right, clear of the device’s safe area. At the bottom, change its arrow, label and destination in place. Keep keyboard focus on the button so a second press returns to the top. Without JavaScript, offer **Back to top** in the footer.
- Lead with what Delegate Ops builds and a question from daily work. Set the question beside a large illustration on a muted grey or blue ground. Place the decision and next action within reach of each other. Let the drawing fill the column without a frame.
- Keep the service description visible above the four industry choices when it no longer fits in the masthead. Give each passage a step count and a question that leads down the page. **View project** opens the matching project from any passage. Include the project name in the link’s accessible text.
- Keep the drawing beside the passages on desktop and above them on phones. Put four named stops below it so readers can move in either direction. The drawing opens a sample. Keep **Example record** beside the status at every size and put the owner on a separate line. Escape closes it. Keep it open across steps so readers can compare decisions.
- Link each example to its project. The closed summary shows the industry, the task and whether a live demo is available. Inside, explain the limits before the demo link. Keep the college project separate from commercial work.
- In About, let readers open a live demo without expanding a project. Use the same action text in both places. Keep client and company names out of the link text.
- End each section with a link to the next one. Group services by task. Distinguish client responsibilities from maintenance. Close with the founder and a verified email reveal. Keep the same navigation choices on the error page where applicable.

## The chart behind the stories

Two banks of depth contours frame the page. A dashed route leads from a paper plane to a compass. The chart is fictional. It connects the stories to the port scene without suggesting a service area. Keep the business location in the founding story and address, away from the service heading and search previews.

The chart is anchored to the small viewport, so a phone's browser bars do not resize it as the reader starts scrolling. The two banks move in opposite directions throughout the page and reverse with the scroll; the plane follows the dashed route and the compass turns a quarter turn over the page. The route waypoints pulse gently while motion is enabled. Choosing a story shifts the banks as a new course is selected, whether by touch, keyboard or pointer. Projects, Process and Contact use solid paper so readers can focus on details. With reduced motion or Motion off, the chart scrolls away with the opening scene. Hide it in print and forced colors.

## Screen palette

[tokens/field-notes.css](tokens/field-notes.css) supplies the public website and [brand bible](docs/brand-bible.html). Ratios below compare text against the page in each theme. Test other pairings separately. Dividers carry no information on their own.

| Role | Light | Dark | Contrast on page, light / dark |
| --- | --- | --- | --- |
| Linen / Midnight | `#DCD5C9` | `#151925` | — |
| Sheet | `#E6DFD3` | `#202638` | — |
| Scene | `#CDC9C4` | `#29354E` | — |
| Ink | `#191E30` | `#E8E4DC` | 11.34 / 13.83 |
| Pencil | `#434656` | `#C0C5D3` | 6.40 / 10.16 |
| Slate | `#0F172A` | `#E8E4DC` | 12.25 / 13.83 |
| Rust / Apricot | `#913611` | `#FFB67E` | 5.26 / 10.22 |
| On accent | `#E6DFD3` | `#151925` | — |
| Cobalt | `#1B4095` | `#AAC7FF` | 6.51 / 10.29 |
| On cobalt | `#E6DFD3` | `#151925` | — |
| Focus | `#6724A3` | `#E5BAFF` | 6.11 / 10.69 |
| Rule | `#A39E99` | `#515971` | — |
| Approved | `#283C76` | `#B6CAFF` | 7.21 / 10.76 |
| Review | `#724000` | `#FFD08B` | 5.88 / 12.23 |
| Revision | `#922038` | `#FFA7B0` | 5.79 / 9.52 |
| Demo | `#1B4095` | `#AAC7FF` | 6.51 / 10.29 |

Projects and Process use the sheet color in both themes. Give each story its own icon and label. Fill the active choice with rust on linen and apricot on midnight blue. Underline links in prose. Reserve violet for keyboard focus. Pair action fills with their matching foreground. Leave space between a control and its focus outline. Start with the device theme. The header lets readers choose Light or Dark and return to Use device theme at any time. See [web.dev’s theme switch guide](https://web.dev/articles/building/a-theme-switch-component) for storing a preference before paint and [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) for testing color pairs.

## Typography

“What did that” opens in Bricolage Grotesque at weight 800. The words “shipment cost?” finish the question in Newsreader Italic at 600, in the same rust or apricot as the current stop. Each story has its own break. Read the question aloud to find it.

Use Bricolage Grotesque at 400 for paragraphs and 600 for buttons and step titles. Story paragraphs run from 17px on phones to 22px on wide screens, with 1.5 line spacing and a maximum width of 43ch. Longer sections can use up to 68ch. Use tabular figures for the step count. Record annotations use the device’s monospace font.

Newsreader introduces Projects, Services, Process, About and Contact. Keep project names and action labels upright so they stay easy to scan. The [font files and licenses](assets/fonts/) travel with the site and the offline brand bible.

## How the mark moves

Keep the wordmark and the space it occupies still. The three horizontal bars arrive 65ms apart. The approval block follows, and the mark settles within 650ms. Hover or focus the home link to see the bars move a little to the right.

The large mark in About uses the same five shapes. As it enters the screen, each piece covers a different distance. Keep the spine still and let the original gaps guide the final alignment. The illustrated panels repeat the curve of the upper bar. Square stops on the route echo the approval block.

At the port, the check appears on the shipment label, the signal changes and the barrier lifts. The truck starts moving after the gate begins to clear. Keep the check and the raised arm visible with motion off. The distant hills move less than the harbor buildings, and the lane markings move fastest.

Finish with the original mark whenever motion is disabled. See [Chrome’s parallax guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/parallax-scroll-effects) for the layered movement and [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) for the controls.

## How a story moves

As readers reach Approval, the gate lifts and the truck moves forward. A check appears on the cargo label. The receipt and bill join it at the next two stops. In the other stories, the scanner, workshop lift and crane show what changes.

Readers can scroll, follow the next question or choose a stop. The line below the drawing marks their progress through the story. The line under the header tracks the whole page in browsers that support scroll timelines. Keep both clear of keyboard focus.

The layout expands to 100rem. Give the illustration just over half the available width on desktop and keep passage text within 43ch. On short laptops, tighten the space above the question so the route stays visible. On phones and portrait tablets, size the scene against both the width and the [small viewport height](https://web.dev/blog/viewport-units) so the browser toolbar has room.

- Give the equipment 550ms to settle. Use 340ms for the step marker and 240ms or less for content changes. A reader can interrupt any transition.
- The drawings have depth. As the reader moves through the story, the road moves farther than the hills. Near Contact, the ship passes the quay as the harbor comes into view. Keep the copy and controls out of these layers.
- Keep **Copy link** and **Close record** at opposite ends of the open record. The link should open the step the reader can see, even if they scrolled there from another step.
- Honor the device’s reduced-motion setting. Otherwise, let readers turn motion off above the story. Keep every state legible with the transitions removed.
- Outline the current stop in rust or apricot. Check the stops before it and leave the ones ahead empty. When the reader goes back, move the checks with them. Opening a record brings the paperwork in from the left. Closing it restores the same scene and stage.
- Section headings arrive first. The paragraph and next action follow at slightly different speeds. Keep whole sentences together, with the text fully visible throughout. Stop movement on focused links and let the reader set the pace.
- The receipt, ledger and seal move toward the handoff as readers reach the next link. Opening a Process panel moves the document and signoff. Project marks respond when their details open. The ship moves when the email control receives focus or the address appears.
- Keep all four steps and their records in reading order without JavaScript. Link to the project from every step. A shared record link should reopen the same decision.

Follow [W3C guidance on in-page navigation](https://www.w3.org/WAI/tutorials/page-structure/in-page-navigation/) for jump links. Check [focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) under the header. [Chrome’s guide to scroll-driven stories](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling) explains the animation technique.

## Release checks

Keep the opening question and controls in place while the page loads. Follow the [rendering checks](docs/performance.md) when changing fonts, illustrations or styles.

Check 320px, tablet and desktop layouts. Test both themes, keyboard focus, text zoom, print and reduced motion. Aim for 44px controls, 4.5:1 for body copy and 3:1 for focus against its surroundings. Avoid pure white, near-white glare, black, yellowed paper, gradients, decorative blur, glows and uppercase labels above headings.
