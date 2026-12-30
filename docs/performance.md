# Page speed and rendering

The homepage starts with Logistics. All four passages are in the page when it loads. As you scroll, the drawing and current stop change. The browser handles the links between passages. With JavaScript off, readers can scroll through all 16 steps.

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

- The homepage uses one Latin variable IBM Plex Sans file for weights 400, 600 and 700. It preloads that file. The counter and annotations share one IBM Plex Mono file.
- The browser selects a compact or horizontal SVG masthead. Both use the original paths. The logo follows the page theme.
- Astro includes the styles in the HTML. This saves a blocking request on the first visit. Returning visitors download the CSS again when they fetch fresh HTML.
- The contact check loads only after a reader requests the address. Keep third-party code out of the first render.

## Repeat the checks

1. Follow the [build steps](maintenance.md#check-a-change). [rendering.test.ts](../tests/rendering.test.ts) checks the selected story, font preload, logo files and an initial page budget of 105 KiB. The budget counts compressed HTML with inline styles and scripts, both fonts, and the larger compressed masthead.
2. In Chrome DevTools, disable the cache. Record several reloads in Performance at each viewport. Inspect the largest element and the layout shift track. Check both themes and the 404 page.
3. In Network, confirm the homepage requests a single masthead and two fonts. Check the project list, motion switch and direct record links before testing the contact flow.
4. Check real visits separately when field data is available. Follow [web.dev’s LCP guidance](https://web.dev/articles/optimize-lcp), [font loading advice](https://web.dev/articles/font-best-practices) and [Core Web Vitals definitions](https://web.dev/articles/vitals).
