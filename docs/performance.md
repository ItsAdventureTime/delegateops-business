# Page speed and rendering

The homepage starts with Logistics. All four passages are in the page when it loads. As you scroll, the drawing and current stop change. The browser handles the links between passages. With JavaScript off, readers can scroll through all 16 steps.

## Logo and scrolling update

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

- The homepage uses one Latin variable IBM Plex Sans file for weights 400, 600 and 700. It preloads that file. The step count uses the same font. Opening a record or a detailed list can load IBM Plex Mono.
- The browser selects a compact or horizontal SVG masthead. The lettering stays fixed. The moving mark uses the five original shapes inline, so it needs no separate request.
- Astro includes the styles in the HTML. This saves a blocking request on the first visit. Returning visitors download the CSS again when they fetch fresh HTML.
- The contact check loads only after a reader requests the address. Keep third-party code out of the first render.

## Repeat the checks

1. Follow the [build steps](maintenance.md#check-a-change). [rendering.test.ts](../tests/rendering.test.ts) checks the selected story, font preload, logo files and two size limits. The 90 KiB check counts compressed HTML, inline styles and scripts, the preloaded font and the larger compressed masthead. The 105 KiB check includes both fonts. Check the Network panel as well, since a new CSS rule could load another font without a preload.
2. In Chrome DevTools, disable the cache. Record several reloads in Performance at each viewport. Inspect the largest element and the layout shift track. Check both themes and the 404 page.
3. In Network, confirm the homepage requests a single masthead and two fonts. Check the project list, motion switch and direct record links before testing the contact flow.
4. Check real visits separately when field data is available. Follow [web.dev’s LCP guidance](https://web.dev/articles/optimize-lcp), [font loading advice](https://web.dev/articles/font-best-practices) and [Core Web Vitals definitions](https://web.dev/articles/vitals).
