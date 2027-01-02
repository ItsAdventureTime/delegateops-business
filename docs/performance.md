# Page speed and rendering

The homepage arrives in four requests. They cover the HTML, one font, one masthead and the tab icon. Styles and scripts travel inside the HTML, so nothing else blocks the first view.

## What the browser downloads

| Opening download | Previous design | Current design | Saved |
| --- | ---: | ---: | ---: |
| Mobile | 83,222 bytes | 45,816 bytes | 37,406 bytes |
| Desktop | 84,276 bytes | 46,869 bytes | 37,407 bytes |

The totals count gzipped HTML, the masthead and the tab icon, plus the font as served. They exclude response headers and the [analytics script Cloudflare adds in production](maintenance.md#check-cloudflare-web-analytics). Most of the saving comes from using one typeface and replacing the illustrations with a few solid shapes.

| File | Size |
| --- | ---: |
| HTML before compression | 95,131 bytes |
| HTML with gzip | 22,375 bytes |
| [Sofia Sans](../assets/fonts/) | 21,424 bytes |
| [Full Markdown edition](https://delegateops.business/index.md) before compression | 13,367 bytes |
| [Share image](../public/social/delegate-ops.png) | 45,150 bytes |

LinkedIn’s two marks load as the reader nears Contact. Turnstile loads when a reader asks for the email address.

## How the page moves

- The browser runs the parallax through [CSS view timelines](https://developer.chrome.com/docs/css-ui/scroll-driven-animations). The page has no scroll listener.
- An [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) marks the step in the middle of the screen. Two more tick the stops already passed and mark the current section. None of them measures the layout.
- Scroll effects move and never change size, so they cause no layout shift. A Chromium check at 1440 × 900 scrolled the whole page with motion on and recorded a shift of 0.
- Opening a panel does change its height. It takes 350 ms in browsers that can [interpolate the size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size) and happens at once in others.

These are local build checks. They don’t predict loading time on a real phone or network. Use Web Analytics for that.

## Repeat the checks

1. Follow the [build steps](maintenance.md#check-a-change). [rendering.test.ts](../tests/rendering.test.ts) fails when the opening download passes 70 KiB or a second font appears.
2. In Chrome DevTools, disable the cache and record several reloads in Performance at a phone and a desktop size. Inspect the largest element and the layout shift track. Check both themes and the 404 page.
3. In Network, confirm one masthead and one font on the first view. Switch industries and open a project. Neither should request another file.
4. Check real visits when field data is available. Follow [web.dev’s LCP guidance](https://web.dev/articles/optimize-lcp), [font loading advice](https://web.dev/articles/font-best-practices) and [Core Web Vitals definitions](https://web.dev/articles/vitals).
