# Page speed and rendering

The homepage starts with Logistics. All four passages are in the page when it loads. As you scroll, the drawing and current stop change. The browser handles the links between passages. With JavaScript off, readers can scroll through all 16 steps.

## Share previews and screenshots

The [share image](../public/social/delegate-ops.png) weighs 95,237 bytes. The page describes it in metadata so a service can fetch it when someone shares a link. The [screenshot gallery](gallery.md) lives in the repository.

The preview tags added 73 compressed bytes to the [first build with the share image](https://github.com/ItsAdventureTime/delegateops-business/commit/9c8b31f).

## Navigation and contact links

The opening download is about 83,222 bytes on mobile and 84,276 bytes on desktop. The HTML weighs 147,900 bytes before compression.

The arrow button uses the scroll tracking that highlights the current section. Its icon and accessible name change in place when the reader reaches or leaves the bottom. The page recalculates that position when the contact section changes height. The LinkedIn button loads its artwork from this site as the reader approaches Contact.

The opening estimate excludes the LinkedIn marks in Contact. The blue file is 8,375 bytes and the white file is 10,621 bytes.

The [full Markdown edition](https://delegateops.business/index.md) is 13,367 bytes before compression. Each [individual project](https://delegateops.business/llms.txt) takes 897 to 2,582 bytes.

## Earlier measurements with the smaller masthead

| Local build | [Original masthead](https://github.com/ItsAdventureTime/delegateops-business/commit/7c2ae07) | Smaller masthead | Saved |
| --- | ---: | ---: | ---: |
| Mobile | 82,708 bytes | 82,179 bytes | 529 bytes |
| Desktop | 85,483 bytes | 83,233 bytes | 2,250 bytes |

The build stores the logo’s curves as short distances between points. The rendering test checks every point against the original artwork. Both fonts keep their existing character sets.

These estimates count gzipped HTML, the favicon, one masthead and both font files. They exclude HTTP headers and the [analytics script Cloudflare adds in production](maintenance.md#check-cloudflare-web-analytics). Check real visits in Web Analytics to see how long the page takes to appear.

Turning motion off removes the chart’s scroll listener. With motion on, browsers that support [registered CSS properties](https://web.dev/blog/at-property-performance) keep each position update on the outer SVG. The paths inside it don’t inherit that changing value.

## Earlier measurements with the new fonts

Both fonts appear in the opening question. Bricolage Grotesque weighs 29,824 bytes and Newsreader Italic adds 16,636. That means one more request on a fresh visit. The smaller [font files](../assets/fonts/) cut the estimated opening download by 2,990 bytes at either screen size.

| Opening download | [Previous build](https://github.com/ItsAdventureTime/delegateops-business/commit/edeadfe) | New type |
| --- | ---: | ---: |
| Mobile | 85,698 bytes | 82,708 bytes |
| Desktop | 88,473 bytes | 85,483 bytes |

These estimates include gzipped HTML, scripts, the matching masthead, the favicon and the WOFF2 files needed on first view. They exclude response headers. A smaller download alone doesn’t tell us how soon a reader sees the page.

In local Chromium 161 tests, the four questions kept their two lines from 320 to 1920 pixels wide. Cumulative layout shift was zero on normal loads. Delaying both fonts by 1.1 seconds moved a few labels in the header. The score rose to 0.00121 at 393 pixels and 0.00236 at 1440 pixels. The first chapter stayed in place.

## Earlier measurements with text motion

Moving the story reader into the HTML cut the initial request count from four to three in headless Chromium 161 at 393 × 852 and 1440 × 900. That test used the previous fonts. On a return visit the browser downloads the reader again if the HTML changes.

| Local build | [Before](https://github.com/ItsAdventureTime/delegateops-business/commit/680b47a) | With text motion |
| --- | ---: | ---: |
| Mobile opening download | 85,383 bytes | 85,698 bytes |
| Desktop opening download | 88,158 bytes | 88,473 bytes |
| Desktop with both fonts | 102,830 bytes | 103,145 bytes |

The totals count gzipped HTML, JavaScript, one masthead and the favicon, plus the WOFF2 files as served. They exclude headers. The new motion and copy add 315 bytes overall. The local browser checks recorded no layout shift. Real devices and networks will vary.

Where browsers support [scroll timelines](https://developer.chrome.com/docs/css-ui/scroll-driven-animations), the heading, paragraph and next question travel up to 8, 12 and 16 pixels at the default font size. The browser moves them as they enter the screen. No extra JavaScript runs on scroll. Other browsers show the text in its final position.

## Opening and closing panels

The plus and minus share one rotating stroke. Projects and Process use [native disclosure transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::details-content). Browsers that can interpolate the height also resize the panel over 240 ms. The site’s motion switch and the device’s reduced motion setting both keep the controls usable without movement.

As a panel changes height, the page updates the section positions for the header. It reuses the four chapter positions and the pinned drawing’s measurements until the story layout changes. The header also downloads just the lettering in the masthead file. The moving mark was already in the page.

The opening download changed from 85,484 to 85,499 bytes on mobile and from 88,258 to 88,274 bytes on desktop. That includes the new search metadata. The difference is too small to predict a change in load time.

Readers that only need the text can request [index.md](https://delegateops.business/index.md) directly. The [first Markdown release](https://github.com/ItsAdventureTime/delegateops-business/commit/65e02fd) produced 13,197 bytes of Markdown and 135,540 bytes of HTML before compression. The Markdown includes the sample records and demo limits. It requires no scripts, fonts or images. A regular page visit downloads neither the Markdown file nor the sitemap.

## First visit and story changes

The page starts with one active drawing. The other three stay in HTML templates until someone chooses a story. Each drawing opens once and stays available for repeat visits. All the artwork still travels with the page, so switching stories needs no extra request.

At startup the story reader watches five elements instead of 20. It tracks the opening drawing and its four steps. The [web.dev guide to responsive interactions](https://web.dev/articles/optimize-inp) explains why it helps to keep the browser’s work small.

| Opening download | [Previous build](https://github.com/ItsAdventureTime/delegateops-business/commit/7156678) | [Story update](https://github.com/ItsAdventureTime/delegateops-business/commit/2084e5f) | Saved |
| --- | ---: | ---: | ---: |
| Compact masthead | 86,055 bytes | 85,484 bytes | 571 bytes |
| Desktop masthead | 89,822 bytes | 88,258 bytes | 1,564 bytes |

These estimates include gzipped HTML, scripts, the favicon and one masthead, plus the opening WOFF2 font. I calculated the previous compact total by swapping in the old compact logo. The build rounds the lettering coordinates in the two web logos and leaves the original artwork intact. The totals exclude response headers and tell us nothing about frame rates or load times on real phones.

## Earlier measurements

The comparisons below describe earlier releases. Each used the test setup described alongside its results.

### Story layout and first visit

I compared the [previous layout](https://github.com/ItsAdventureTime/delegateops-business/commit/6c1bf57) with the wider layout in clean Chrome sessions at 1440 × 836. The opening page now uses Plex Sans for the step count and process numbers. Plex Mono loads when the example label appears.

| Local build | Previous | Wider layout |
| --- | ---: | ---: |
| Requests on the initial visit | 6 | 5 |
| Opening payload | 101,989 bytes | 87,800 bytes |
| Payload with both fonts | 101,989 bytes | 102,472 bytes |
| SVG paths in the page | 423 | 286 |

The local server log identifies the requested files. The totals use gzip for HTML, the story script, the desktop logo and the SVG favicon, plus the actual WOFF2 file sizes. They exclude headers. The first view saves 14,189 bytes. Loading both fonts costs 483 bytes more than before. These are build comparisons. They do not measure field load times or frame rates.

The skyline, container ribs and crane braces now use compound paths. Indoor scenes skip the outdoor layers. The [parallax effect](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/parallax-scroll-effects) uses CSS transforms tied to the story. The reading position accounts for the pinned drawing and the spacing between steps, so a tall screen can show the next heading without selecting it early.

### Logo and scrolling update

I compared the new page with [the previous scrolling layout](https://github.com/ItsAdventureTime/delegateops-business/commit/fe6a484). I alternated five loads of each version at each window size. The local server disabled caching, compressed HTML and SVG, and delayed each response by 75 ms. Both versions included the same measurement script.

| Chrome measurement | 390 × 844 before | 390 × 844 after | 1440 × 900 before | 1440 × 900 after |
| --- | ---: | ---: | ---: | ---: |
| Response bodies, bytes | 94,354 | 81,586 | 98,121 | 85,353 |
| Requests | 4 | 3 | 4 | 3 |
| Font files | 2 | 1 | 2 | 1 |
| First Contentful Paint | 276 ms | 272 ms | 268 ms | 276 ms |
| Largest Contentful Paint | 276 ms | 272 ms | 268 ms | 276 ms |
| Initial layout shift | 0 | 0 | 0 | 0 |

Both sizes saved 12,768 bytes on the first visit. Median paint time fell by 4 ms at phone width and rose by 8 ms on desktop. The runs overlapped enough that I wouldn’t promise a faster paint. Neither layout overflowed horizontally.

The timing and layout figures are medians from desktop Chrome. Window size changed, but CPU and bandwidth were unthrottled. I counted response bodies through 700 ms after load and font readiness, excluding headers and favicons. These figures describe initial rendering on a local server. Real phones and networks will vary.

Scrolling used to measure the header, sections and visible story on every frame. The page now saves those positions and measures again when the layout changes. It reads the positions together before updating the current step, following [web.dev’s guidance on layout work](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing).

## Earlier Chrome measurements

These measurements cover the earlier load-time improvements, before the continuous scrolling layout. The current build still has to pass the 105 KiB check below.

The baseline was [commit 471be25](https://github.com/ItsAdventureTime/delegateops-business/commit/471be25). Each viewport had five alternating loads of each build. The local server disabled caching, compressed HTML, CSS and SVG with gzip, and delayed each response by 75 ms. Both versions included the same temporary measurement script.

| Homepage measurement | 390 × 844 before | 390 × 844 after | 1440 × 900 before | 1440 × 900 after |
| --- | ---: | ---: | ---: | ---: |
| Response bodies, bytes | 143,062 | 92,526 | 143,062 | 96,293 |
| Requests | 7 | 4 | 7 | 4 |
| Font files | 5 | 2 | 5 | 2 |
| First Contentful Paint | 236 ms | 248 ms | 248 ms | 252 ms |
| Largest Contentful Paint | 260 ms | 248 ms | 272 ms | 252 ms |
| Initial layout shift | 0.3122 | 0 | 0.7802 | 0 |

Times and layout shifts are medians. The first visible content arrived slightly later in these runs. The largest visible element finished sooner. The clearest gains were the smaller downloads and the steadier layout.

These are local measurements at two viewport sizes. The test used desktop Chrome without CPU or bandwidth throttling. It counted encoded response bodies through 700 ms after load and font readiness, excluding headers and favicons. Initial layout shift covers that short interval. It cannot establish field Core Web Vitals or performance on a particular phone.

## What the browser loads

- The homepage preloads Bricolage Grotesque. The first question brings in Newsreader Italic. Records use the device’s monospace font.
- The browser selects a compact or horizontal SVG masthead. The lettering stays fixed. The moving mark uses the five original shapes inline, so it needs no separate request.
- Astro includes the styles in the HTML. This saves a blocking request on the first visit. Returning visitors download the CSS again when they fetch fresh HTML.
- Cloudflare adds Web Analytics to the live page. Turnstile loads separately when a reader asks for the email address.

## Repeat the checks

1. Follow the [build steps](maintenance.md#check-a-change). [rendering.test.ts](../tests/rendering.test.ts) checks the selected story, font preload, licenses and logo files. The 90 KiB limit covers compressed HTML with inline styles and scripts, separate JavaScript, the SVG favicon, both fonts and the larger compressed masthead.
2. In Chrome DevTools, disable the cache. Record several reloads in Performance at each viewport. Inspect the largest element and the layout shift track. Check both themes and the 404 page.
3. In Network, confirm the initial story requests one masthead and two fonts. Opening a record should load no more fonts. Check the project list, motion switch and direct record links before testing the contact flow.
4. Check real visits separately when field data is available. Follow [web.dev’s LCP guidance](https://web.dev/articles/optimize-lcp), [font loading advice](https://web.dev/articles/font-best-practices) and [Core Web Vitals definitions](https://web.dev/articles/vitals).
