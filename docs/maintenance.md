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

[HeroApprovalLedger.astro](../src/components/HeroApprovalLedger.astro) renders four steps for each industry, with the record beside each one. Links between steps point to `#passage-…`. **Copy link** and the record list in Projects point to `#story-…`. Both open the right line and scroll to the step.

An [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) watches the middle of the screen and marks the step there. The page runs no script on scroll.

If you reorder sections, update [HeaderLedger.astro](../src/components/HeaderLedger.astro) and the [next section links](../src/components/NextSection.astro) in page order. The header ends with About. The observer also watches Contact so it can clear the current link when readers reach the inquiry options.

Without JavaScript all four stories appear in full, one line after another.

## Keep search results and the text version in sync

The [sitemap](../public/sitemap.xml) lists the homepage once. The story links jump to sections of that page. Add another URL only when it leads to a separate public page that should appear in search results.

Astro builds [the full text](https://delegateops.business/index.md) and [individual project files](../src/pages/markdown/%5Bid%5D.md.ts) from the same [project records](../src/data/ledger-content.ts). Edit the [shared template](../src/lib/project-markdown.ts) to change how both editions present a project. The [full edition](../src/pages/index.md.ts) also includes [services and company details](../src/data/site-content.ts). Keep the demo limits next to the links. Send inquiries to the contact section so the email address stays behind Turnstile.

The [agent index](../src/pages/llms.txt.ts) follows the [llms.txt proposal](https://llmstxt.org/). Astro generates the index and all six Markdown files at build time. The homepage advertises `/index.md` in its HTML head and HTTP `Link` header. Keep the visitor navigation and footer free of Markdown links.

After a release, follow a link from [llms.txt](https://delegateops.business/llms.txt). Check for a `200` response, a `text/markdown` content type and a canonical link to the homepage. Use the explicit Markdown URLs. A request for the homepage can return HTML even with `Accept: text/markdown`.

Check that [robots.txt](https://delegateops.business/robots.txt) points to the sitemap. [Cloudflare can add managed rules](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) above the repository rules. Search access and training permissions are separate. For example, [OpenAI uses different crawlers](https://developers.openai.com/api/docs/bots) for search and training.

### Tell search engines about a change

Update `lastmod` in [sitemap.xml](../public/sitemap.xml) when the page’s content, links or structured data change significantly. Use the actual date of the change. Leave the date alone for routine builds.

Once the updated page is live, [IndexNow](https://www.indexnow.org/documentation) can notify participating search engines. The [public verification file](../public/43c81da5a9b84717a62d8deb5a22fbc7.txt) proves control of the host. Keep its filename and contents in sync. Submit the homepage once per significant update.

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
| Replace a typeface | Check the [font sources and licenses](../assets/fonts/) and edit [faces.css](../assets/fonts/faces.css) and `--font-sans` in [through-line.css](../tokens/through-line.css). |
| Move the line break in a story question | In [ledger-content.ts](../src/data/ledger-content.ts), put the opening words first and the closing phrase second. The Markdown page joins them with a space. |
| Adjust the layout | [site.css](../src/styles/site.css) |
| Change an animation | [motion.css](../src/styles/motion.css) |
| Set website and brand bible colors | [through-line.css](../tokens/through-line.css) |
| Change the industry signs | [Pictogram.astro](../src/components/Pictogram.astro) |
| Change the line in Contact | [PracticeAndInquiry.astro](../src/components/PracticeAndInquiry.astro) |

The position of the line comes from a few custom properties at the top of [site.css](../src/styles/site.css). `--lines` keeps the last line clear of the page arrow. `--cx` is the distance from the right edge to the middle of the selected line, `--wide` is its width and `--pitch` is the space between lines. The bend is one SVG path that scales with `--wide`.

[motion.css](../src/styles/motion.css) only adds movement. Keep the finished position of every element in `site.css` so the page reads the same with motion off or without support for [view timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-timeline).

Edit the [source logos](../assets/logo/) and check the [design rules](../DESIGN.md). Astro loads [sync-assets.mjs](../scripts/sync-assets.mjs) when it reads the project configuration. The script copies the public artwork and produces two transparent mastheads and a browser tab icon with light and dark colors. Run `npm run sync:assets` to refresh them separately.

[BrandLockup.astro](../src/components/BrandLockup.astro) keeps the lettering from those files. [BrandMark.astro](../src/components/BrandMark.astro) reads the original mark at build time so the bars and approval block can move independently. If the artwork changes, check the five shapes in the rendering test and compare both headers with the originals at 540px and 541px.

### Screenshots and share previews

Open [brand-bible.html](brand-bible.html) from your checkout to check the fonts and colors. When the opening story changes, refresh the [light](homepage.jpg) and [dark](homepage-dark.jpg) README screenshots at 1440 × 836.

For the [gallery](gallery.md), capture each story and section in a desktop browser and a phone viewport. Turn on reduced motion, wait for the font to load and keep the email address hidden. Save the screenshots under `docs/` so they stay out of the website build.

Use the same [share image](../public/social/delegate-ops.png) for the website and GitHub. To change it, edit [share-card.html](share-card.html) and take a screenshot at 1280 × 640. Publish it in both places.

- **Website** — Check the image URL, dimensions and description in [BaseLayout.astro](../src/layouts/BaseLayout.astro). After the site builds, open the [published image](https://delegateops.business/social/delegate-ops.png) and check the page’s [Open Graph tags](https://ogp.me/).
- **GitHub** — Open the repository’s **Settings**, find **Social preview** and choose **Edit** to upload the PNG. A push alone won’t replace it. [GitHub recommends 1280 × 640 pixels](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) and requires a file under 1 MB.

## Check the reading paths

Try the following checks with a keyboard and on a narrow screen.

1. Scroll from Budget to Approval. The marker should stay beside the text, Approval’s ring should fill, then change to a tick as it rises past the marker. Scroll back and check that both changes reverse. Try **Who approves it?**.
2. Choose each industry sign. The line should draw itself to its own column, and the buttons, header link and Process section should take its color. Check Back and Forward.
3. In Cash release, choose **Copy link** and paste it into a fresh tab. The address should end in `#story-logistics-2` and open that record. Block clipboard access and try again. **Use address bar** should appear and the address should point to the same record.
4. Open Medical supplies under Projects and choose **Stock hold**. The page should switch to the green line at the third stop.
5. Open and close a project three times and reverse halfway through. The plus should turn into a minus on every opening. Repeat with **Expand all projects** and **How I maintain the system**. Try Enter and Space. On a wide screen, check that the remaining lines pass an open project on the right.
6. Switch **Motion** off. Every line, record and mark should sit in its final place. Reload and check that the choice holds. With system reduced motion on, the switch should disappear.
7. On a phone, check that the five section links stay at the top while the logo scrolls away. Follow About, then **Tell me about your project**. At Contact no link should be marked. Scroll back and check that About is marked again.
8. At 320 × 560, go through all four stories. The stop names should alternate above and below the line without touching. At 1060 pixels wide, the question should stay clear of the industry signs.
9. Tab to the Color theme selector. Choose Dark, reload and check that the page stays dark. Repeat for Light. Choose Use device theme and check that changing the system appearance updates the page.
10. Check every demo in Projects and About. Each pair of links should describe the same task and open the same site. Check the disclosure before each project link.
11. Press the arrow in the lower right. The same button should stay in place, point up at the bottom and change its accessible name from **Scroll to bottom** to **Back to top**. Press Enter to return to the top, then Space to go back down without tabbing again.
12. Turn JavaScript off. All four stories should appear in full and the footer should offer **Back to top**.

Check [W3C’s sticky content example](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110.html) when changing the header or arrow. Follow the [W3C focus and target guidance](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) and [GOV.UK guidance on optional details](https://design-system.service.gov.uk/components/details/). Use [Core Web Vitals](https://web.dev/articles/vitals) to assess loading, responsiveness and layout stability on the deployed site.

### Publish a demo

Each project in [ledger-content.ts](../src/data/ledger-content.ts) has a short `demoAction`. The site shows it only when the project also has a `demo` with a verified URL and status label. Medical supplies, Auto repair and Construction already have suggested actions. Check the wording against the working demo before adding its URL.

Use a verb and a task. Leave out client and company names. Update the project disclosure and the expected links in [stories.test.ts](../tests/stories.test.ts) and [rendering.test.ts](../tests/rendering.test.ts). Confirm that each link works with the keyboard and fits at 320 px.

## Check Cloudflare Web Analytics

Open the published homepage with the Network panel open. Filter for `beacon.min.js` and reload. Cloudflare should add one script. Look for a successful POST to `/cdn-cgi/rum` on the same domain. If the browser reports a policy violation, compare the blocked URL with [the response headers](../public/_headers).

The script policy allows both `/beacon.min.js` and versioned paths under `/beacon.min.js/` on `static.cloudflareinsights.com`. The existing `connect-src 'self'` covers reporting. [Cloudflare’s instructions](https://developers.cloudflare.com/web-analytics/faq/) distinguish automatic injection from a manual installation. Adding a second script can count visits twice. Local builds omit the injected script.

## Contact verification

LinkedIn [retired its public profile badge](https://www.linkedin.com/help/linkedin/answer/a517984). **Connect** opens Juan Karlo’s profile and works without JavaScript or Turnstile. Check both [local marks](../public/linkedin/) in Light, Dark and Use device theme. A screen reader should announce **Connect on LinkedIn**.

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
