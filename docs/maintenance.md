# Maintaining the Delegate Ops website

The site uses Astro and TypeScript. Cloudflare serves the built pages and runs the Worker that verifies contact requests. The repository includes the website and brand assets. Each demo runs separately.

## Run a local copy

Use Node.js 22 as specified in [`.nvmrc`](../.nvmrc). Run the following commands from the repository root in a project container.

```sh
npm ci
npm run dev
```

Open the URL Astro prints. Append `?theme=light` or `?theme=dark` to check a theme without changing your saved preference. The stories work without contact credentials.

## Check a change

```sh
npm run check
npx cf build
npm test
```

Build before testing. The rendering tests read `.cloudflare/output/v1/workers/default/assets/`. Without that output they skip, and stale output can give misleading results. See [performance measurements](performance.md) for the page size limit and the browser checks.

<details>
<summary>Commands for the maintainer’s sandbox</summary>

The project launcher runs the same steps inside its container.

```sh
jk-sbx-project implement 'timeout 180 npm ci'
jk-sbx-project implement 'timeout 180 npm run check'
jk-sbx-project implement 'timeout 180 npx cf build'
jk-sbx-project implement 'timeout 180 npm test'
jk-sbx-project publish 3000 'npm run dev -- --host 0.0.0.0 --port 3000'
```

Open [localhost:3000](http://localhost:3000). Run `jk-sbx-project stop` when you finish.
</details>

## Edit a story

Check the [company profile](company-profile.md) for project facts and the [brand guidelines](brand-guidelines.md) for names and demo limits. Edit [ledger-content.ts](../src/data/ledger-content.ts) to change a story. Keep the four commercial projects together and Iron District separate.

Before publishing, read the [writing guide](brand-guidelines.md#writing-for-a-quick-scan) and check the story twice.

1. Read only the opening question and step headings. The last step should answer the question and link to the project.
2. Read the full story aloud. Keep one decision per step. Check that the record names the right person and that the next passage answers the question on the link.

Keep each chapter’s stage, owner, decision and record together. Keep the IDs stable. For example, [the third logistics step](https://delegateops.business/#story-logistics-3) opens the expense record.

[HeroApprovalLedger.astro](../src/components/HeroApprovalLedger.astro) renders the model, four steps and four records for each business. Links between steps point to `#passage-…`. **Copy link** and the record list in Projects point to `#story-…`. Both open the right model and scroll to the step.

An [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) finds the step being read and sets `data-step` on the story. The camera, the tags and the job follow that number in [site.css](../src/styles/site.css). One scroll listener turns the page arrow.

If you reorder sections, update [HeaderLedger.astro](../src/components/HeaderLedger.astro) and the [next section links](../src/components/NextSection.astro) in page order. The header ends with About. The observer also watches Contact so it can clear the current link when readers reach the inquiry options.

Each chapter has three or four `figures` for its record. The third chapter of every story also has a `decision` with the figures after the choice. Keep the labels the same before and after. [stories.test.ts](../tests/stories.test.ts) adds up the sample amounts, so a changed budget line needs a changed total. Every amount, date and lot number on the page is made up.

Without JavaScript all four stories appear in full, one after another. The decision buttons stay hidden because they need the script.

## Keep search results and the text version in sync

Astro builds the [sitemap](../src/pages/sitemap.xml.ts). It lists the homepage and one page for each commercial project. Iron District stays on the homepage because its text is too short for a page of its own. Google advises against [adding pages just to match more searches](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), so add one only when it gives readers something to use.

A [project page](../src/pages/projects/%5Bid%5D.astro) shows the project’s four sample records together. Its heading, search description and picture description are under `page` in [ledger-content.ts](../src/data/ledger-content.ts). Keep the description under 160 characters. When you add a commercial project, add its two `Link` rules to [_headers](../public/_headers).

Astro builds [the full text](https://delegateops.business/index.md) and [individual project files](../src/pages/markdown/%5Bid%5D.md.ts) from the same [project records](../src/data/ledger-content.ts). Edit the [shared template](../src/lib/project-markdown.ts) to change how both editions present a project. The [full edition](../src/pages/index.md.ts) also includes [services and company details](../src/data/site-content.ts). Keep the demo limits next to the links. Send inquiries to the contact section so the email address stays behind Turnstile.

The [agent index](../src/pages/llms.txt.ts) follows the [llms.txt proposal](https://llmstxt.org/). Astro generates the index and all six Markdown files at build time. Each page names its Markdown version in the HTML head and the HTTP `Link` header. Keep the visitor navigation and footer free of Markdown links.

### Send Markdown to agents

Cloudflare’s [Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/) converts pages on its paid plans. This site gets the same result from [its own Worker](../src/worker.ts). When a request for the homepage or a project page names `text/markdown`, the Worker sends the matching Markdown file from the same address. Browsers don’t name that type, so they get the normal page. [negotiate.ts](../src/lib/negotiate.ts) holds the rule.

Requests for those five pages now run the Worker and [count toward its daily limit](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). On the free plan, requests above the limit get a `429` error. Pictures, fonts and the Markdown files still load without the Worker. If traffic gets close to the limit, remove `/` and `/projects/*` from `runWorkerFirst` in [cloudflare.config.ts](../cloudflare.config.ts). Agents can still follow the links to the Markdown files.

After a release, run these two requests. The first should answer with `text/markdown` and the second with `text/html`. Both should include `Vary: Accept`.

```sh
curl -sI -H 'Accept: text/markdown' https://delegateops.business/projects/logistics/
curl -sI https://delegateops.business/projects/logistics/
```

Then follow a link from [llms.txt](https://delegateops.business/llms.txt). A project file should name its project page as canonical. The full edition and Iron District should name the homepage.

Check that [robots.txt](https://delegateops.business/robots.txt) points to the sitemap. [Cloudflare can add managed rules](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) above the repository rules. Search access and training permissions are separate. For example, [OpenAI uses different crawlers](https://developers.openai.com/api/docs/bots) for search and training.

The [repository rules](../public/robots.txt) allow search and AI answers and ask companies not to train on the site. Cloudflare’s dashboard setting decides which training crawlers it blocks. Change both together.

### Tell search engines about a change

Update `updated` in [site-content.ts](../src/data/site-content.ts) when the content, links or structured data change significantly. The sitemap, the structured data and the Markdown files all use that date. Use the actual date of the change. Leave it alone for routine builds.

Once the updated page is live, [IndexNow](https://www.indexnow.org/documentation) can notify participating search engines. The [public verification file](../public/43c81da5a9b84717a62d8deb5a22fbc7.txt) proves control of the host. Keep its filename and contents in sync. Submit each changed page once per significant update.

```sh
curl --fail --show-error --get https://api.indexnow.org/indexnow \
  --data-urlencode 'url=https://delegateops.business/' \
  --data-urlencode 'key=43c81da5a9b84717a62d8deb5a22fbc7' \
  --write-out 'HTTP %{http_code}\n'
```

An accepted request confirms receipt. Each engine decides when to crawl and index the page. For Google, use [URL Inspection](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) in the verified Search Console property. Google explains how it treats [Markdown and AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Change the layout or artwork

| Task | Where to edit |
| --- | --- |
| Reorder sections | [index.astro](../src/pages/index.astro) |
| Change metadata, the font preload or theme selection | [BaseLayout.astro](../src/layouts/BaseLayout.astro) and [HeaderLedger.astro](../src/components/HeaderLedger.astro) |
| Replace a typeface | Check the [font sources and licenses](../assets/fonts/) and edit [faces.css](../assets/fonts/faces.css) and `--font-sans` in [scale-model.css](../tokens/scale-model.css). |
| Change the opening headline | `opening` in [site-content.ts](../src/data/site-content.ts) |
| Adjust the layout | [site.css](../src/styles/site.css) |
| Change an animation | [motion.css](../src/styles/motion.css) |
| Set website and brand bible colors | [scale-model.css](../tokens/scale-model.css) |
| Change a model | [scenes.js](../scripts/scenes/scenes.js), then [render it again](#render-the-models) |
| Change where the camera stops | `stops` and `looks` in [scenes.js](../scripts/scenes/scenes.js) |
| Change a picture on the page | [Scene.astro](../src/components/Scene.astro) for the four places and [Model.astro](../src/components/Model.astro) for the small objects |

[motion.css](../src/styles/motion.css) only adds movement. Keep the finished position of every element in `site.css` so the page reads the same with motion off or without support for [view timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline).

Edit the [source logos](../assets/logo/) and check the [design rules](../DESIGN.md). Astro loads [sync-assets.mjs](../scripts/sync-assets.mjs) when it reads the project configuration. The script copies the public artwork and produces two transparent mastheads and a browser tab icon with light and dark colors. Run `npm run sync:assets` to refresh them separately.

[BrandLockup.astro](../src/components/BrandLockup.astro) keeps the lettering from those files. [BrandMark.astro](../src/components/BrandMark.astro) reads the original mark at build time so the bars and approval block can move independently. If the artwork changes, check the five shapes in the rendering test and compare both headers with the originals at 540px and 541px.

### Render the models

[kit.js](../scripts/scenes/kit.js) holds the parts, such as trucks, shelves and people. [scenes.js](../scripts/scenes/scenes.js) places them. The floor color has to match the page background in both themes, and [colors.test.ts](../tests/colors.test.ts) checks that it does.

1. Get [three.js](https://threejs.org/) and [Playwright](https://playwright.dev/docs/browsers) without adding them to the project: `npm install --no-save three@0.188.0 playwright`. Then run `npx playwright install chromium`.
2. Render a quick draft of one scene: `node scripts/scenes/shoot.mjs draft 1440 12 auto-repair`. The numbers are the width and the count of light samples.
3. Render everything at full quality: `node scripts/scenes/shoot.mjs final 4320 110`. Without a graphics card, leave it running for an hour or more.
4. Convert the pictures: `node scripts/scenes/encode.mjs final`. It writes [assets/scenes](../assets/scenes/), with a 1,200-pixel copy of each large project model for phones, and the positions in [scenes.json](../src/data/scenes.json). The `pins` in a scene set what each tag points at. The script also fades the empty floor at the top and bottom, so the picture meets the page without an edge. If you change the page background in the color file, update `floors` in the script too.

The four demo pictures in About are cropped screenshots in [assets/screens](../assets/screens/). When a demo changes, take a new screenshot at the same 1300 × 800 size. Crop out the client’s name and logo.

Commit the AVIF files and the JSON together. Delete the folders with the PNG files. A draft of one scene writes positions for that scene only, so convert from a folder that holds all of them.

### Screenshots and share previews

Open [brand-bible.html](brand-bible.html) from your checkout to check the fonts and colors. When the opening story changes, refresh the [light](homepage.jpg) and [dark](homepage-dark.jpg) README screenshots at 1440 × 836.

For the [gallery](gallery.md), capture each story and section in a desktop browser and a phone viewport. Turn on reduced motion, wait for the font to load and keep the email address hidden. Save the screenshots under `docs/` so they stay out of the website build.

Use the same [share image](../public/social/delegate-ops.png) for the website and GitHub. To change it, edit [share-card.html](share-card.html) and take a screenshot at 1280 × 640. Publish it in both places.

- **Website** — Check the image URL, dimensions and description in [BaseLayout.astro](../src/layouts/BaseLayout.astro). After the site builds, open the [published image](https://delegateops.business/social/delegate-ops.png) and check the page’s [Open Graph tags](https://ogp.me/).
- **GitHub** — Open the repository’s **Settings**, find **Social preview** and choose **Edit** to upload the PNG. A push alone won’t replace it. [GitHub recommends 1280 × 640 pixels](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) and requires a file under 1 MB.

## Check the reading paths

Try the following checks with a keyboard and on a narrow screen.

1. Choose **Follow a sample job**. The camera should move to the office and the truck should follow. Scroll through all four steps and back. The tag should stay on its spot and the current step name should change.
2. Choose each business. The model, the sample record and **Follow a sample job** should all change. Check Back and Forward.
3. In Cash release, choose **Copy link** and paste it into a fresh tab. The address should end in `#story-logistics-2` and open that record. Block clipboard access and try again. **Use address bar** should appear and the address should point to the same record.
4. In the third step of each story, press the decision button. The figures, the status and the sentence below should change. Press **Undo** and check that the first figures return.
5. Open Medical supplies under Projects and choose **Stock hold**. The warehouse should appear at the third step. Open and close a project three times and reverse halfway through. Repeat with **Expand all projects** and **How I maintain the system**. Try Enter and Space.
6. Switch **Motion** off. Every step should show its view at once. Reload and check that the choice holds. With system reduced motion on, the switch should disappear.
7. On a phone, check that the five section links stay at the top while the logo scrolls away. Follow About, then **Tell me about your project**. At Contact no link should be marked. Scroll back and check that About is marked again.
8. At 320 × 560, go through all four stories. The step names and the tag should stay inside the picture. At 1060 pixels wide, the record should stay clear of the headline. At 2400 × 1300, the headline should take two lines and the content should reach close to both edges.
9. Tab to the Color theme selector. Choose Dark, reload and check that the page stays dark. Repeat for Light. Choose Use device theme and check that changing the system appearance updates the page.
10. Check every demo in Projects and About. Each pair of links should describe the same task and open the same site. Check the disclosure before each project link.
11. Press the arrow in the lower right. At the end of the page the same button should point up and change its name from **Scroll to bottom** to **Back to top**. Scroll part of the way up by hand. It should still point up, and pressing it should go all the way to the top, where it points down again. Use Enter and Space too, without tabbing again. Repeat on a project page. Use a Blink browser such as Chrome and a Gecko browser such as Firefox, both on a computer and on an Android phone. Try each with an ad blocker that has its annoyance lists turned on.

    The button’s name is hidden text in [PageArrow.astro](../src/components/PageArrow.astro). Don’t move it to `aria-label` or `title`. [Fanboy’s Annoyance List](https://easylist.to/easylist/fanboy-annoyance.txt) hides every element with `aria-label="Back to top"`, so visitors who use the list would lose the button at the end of the page.
12. Turn JavaScript off. All four stories should appear in full, each with its model. The arrow stays hidden, so use the header links.

Check [W3C’s sticky content example](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110.html) when changing the header or arrow. Follow the [W3C focus and target guidance](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) and [GOV.UK guidance on optional details](https://design-system.service.gov.uk/components/details/). Use [Core Web Vitals](https://web.dev/articles/vitals) to assess loading, responsiveness and layout stability on the deployed site.

### Publish a demo

Each project in [ledger-content.ts](../src/data/ledger-content.ts) has a short `demoAction`. The site shows it only when the project also has a `demo` with a verified URL and status label. Construction has a suggested action and no public demo yet. Check the wording against the working demo before adding its URL. If the link names a task, point it at the screen where that task starts when the demo allows it. Medical supplies opens on the stock list.

The Medical supplies and Auto repair demos are shared, so a visitor’s changes stay until the data is reset. Auto repair resets an hour after the last change. In Medical supplies, choose **More tools**, then **Reset sample data**.

Use a verb and a task. Leave out client and company names. Update the project disclosure and the expected links in [stories.test.ts](../tests/stories.test.ts) and [rendering.test.ts](../tests/rendering.test.ts). Confirm that each link works with the keyboard and fits at 320 px.

## Check Cloudflare Web Analytics

Open the published homepage with the Network panel open. Filter for `beacon.min.js` and reload. Cloudflare should add one script. Look for a successful POST to `/cdn-cgi/rum` on the same domain. If the browser reports a policy violation, compare the blocked URL with [the response headers](../public/_headers).

The script policy allows both `/beacon.min.js` and versioned paths under `/beacon.min.js/` on `static.cloudflareinsights.com`. The existing `connect-src 'self'` covers reporting. [Cloudflare’s instructions](https://developers.cloudflare.com/web-analytics/faq/) distinguish automatic injection from a manual installation. Adding a second script can count visits twice. Local builds omit the injected script.

## Contact verification

LinkedIn [retired its public profile badge](https://www.linkedin.com/help/linkedin/answer/a517984). **Connect** opens Juan Karlo’s profile and works without JavaScript or Turnstile. The [local mark](../public/linkedin/) is black in the light theme and white in the dark one. Check it in Light, Dark and Use device theme. A screen reader should announce **Connect on LinkedIn**.

If Juan Karlo changes his [public profile URL](https://www.linkedin.com/help/linkedin/answer/a522735), update `linkedInUrl` in [site-content.ts](../src/data/site-content.ts) and the link in the README. Check the contact section, the full Markdown edition and the founder’s `sameAs` property.

For local verification, copy `.dev.vars.example` to the ignored `.dev.vars` and use the test values. The browser gets the public configuration from `GET /api/contact-reveal`. The Worker checks the token on `POST /api/contact-reveal` before returning the address. Keep the address out of source, static HTML, client scripts and test output.

On desktop and mobile, choose **Show email address**. Leave the [Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/) visible long enough to check the gap below **Connect**. After verification, the address and **Copy email** should have the same clearance. Check that the address wraps on narrow screens. Try the page arrow in both directions after the contact section changes height.

## Cloudflare Workers Builds

The site uses Astro with `@astrojs/cloudflare` and Workers Static Assets. For GitHub builds, connect `ItsAdventureTime/delegateops-business` in Workers & Pages and use these settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build | `npx cf build` |
| Production deployment | `npx cf deploy --prebuilt` |
| Preview deployment | `npx cf previews deploy` |

In the Worker’s Variables and Secrets settings, set the following values.

| Name | Purpose |
| --- | --- |
| `TURNSTILE_SITE_KEY` | Public widget key for `delegateops.business` |
| `TURNSTILE_SECRET_KEY` | Secret the Worker uses to check a Turnstile response |
| `CONTACT_EMAIL` | Address the Worker returns after verification |
| `TURNSTILE_HOSTNAMES` | Optional host list. See [the defaults](../cloudflare.config.ts) for production and local addresses. |

## What stays local

The [ignore rules](../.gitignore) keep these out of the public repository:

- Build output, generated logo copies, coverage and browser test results
- Secrets such as `.env`, `.dev.vars` and key files
- The product brief, and any file with `.local.` in its name
- Instructions, settings, memories and reports of AI assistants and their plugins
- Retired files in `not-needed-now-2027/`, including the previous design. Delete the folder when nobody needs it.

A rule only works for files Git doesn’t track yet. If a private file was committed, [stop tracking it first](https://docs.github.com/en/get-started/git-basics/ignoring-files) with `git rm --cached`. Earlier commits still show it. If it held a password or key, replace that first, then follow [GitHub’s steps for removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

One guardrail test reads `tests/private-phrases.local.json`, a list of patterns that must not appear in the source or docs. Git skips that file, and the test is skipped without it. Keep a copy when you move to another computer.

Keep the design guide, published screenshots, original logos, lockfile and `.dev.vars.example` under version control.
