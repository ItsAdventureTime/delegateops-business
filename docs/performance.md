# Page speed and rendering

The first view needs six files. They are the HTML, one font, one masthead, the tab icon and two pictures, one for the model and one for the job that moves across it. Styles and scripts travel inside the HTML, so nothing else blocks the page.

## What the browser downloads

| First view | Page and font | Pictures | Total |
| --- | ---: | ---: | ---: |
| Phone with a sharp screen | 50,220 bytes | 117,158 bytes | 167,378 bytes |
| Desktop | 51,287 bytes | 53,323 bytes | 104,610 bytes |
| Desktop with a sharp screen | 51,287 bytes | 117,158 bytes | 168,445 bytes |

The totals count gzipped HTML, the masthead and the tab icon, plus the font and pictures as served. They exclude response headers and the [analytics script Cloudflare adds in production](maintenance.md#check-cloudflare-web-analytics). The previous design sent 46,869 bytes to a desktop. The pictures account for most of the difference.

Each model comes in three sizes. The browser picks one for the first view, then swaps in the 4,320-pixel file when the story starts and the camera moves closer. A visitor who scrolls the whole page on a sharp desktop screen downloads about 841 KiB of pictures, or 728 KiB on a phone. Each picture has a day and a night version, and the browser fetches only the one on show.

| File | Size |
| --- | ---: |
| HTML before compression | 114,435 bytes |
| HTML with gzip | 26,770 bytes |
| [Sofia Sans](../assets/fonts/) | 21,424 bytes |
| Largest picture, the port by day at 4,320 pixels | 179,970 bytes |
| [Full Markdown edition](https://delegateops.business/index.md) before compression | 15,148 bytes |
| [Share image](../public/social/delegate-ops.png) | 451,441 bytes |

LinkedIn’s mark loads as the reader nears Contact. Turnstile loads when a reader asks for the email address.

## How the page moves

- The models are finished pictures. The browser moves and scales them with CSS, and no 3D code reaches the visitor.
- An [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) finds the step being read. The story then gets a new step number and the camera transition runs once.
- One passive scroll listener turns the page arrow near the end of the page. It reads the scroll position and the page height.
- [CSS view timelines](https://developer.chrome.com/docs/css-ui/scroll-driven-animations) move the project pictures and the models beside the services.
- Every picture has a fixed size before it loads. A Chromium check scrolled the whole page with motion on and recorded no layout shift at 1440 × 900 or 390 × 844.
- Opening a panel does change its height. It takes 350 ms in browsers that can [interpolate the size](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size) and happens at once in others.

These are local build checks. They don’t predict loading time on a real phone or network. Use Web Analytics for that.

## Repeat the checks

1. Follow the [build steps](maintenance.md#check-a-change). [rendering.test.ts](../tests/rendering.test.ts) fails when the page and font pass 70 KiB, a picture passes 400 KiB or a second font appears.
2. In Chrome DevTools, disable the cache and record several reloads in Performance at a phone and a desktop size. Inspect the largest element and the layout shift track. Check both themes and the 404 page.
3. In Network, confirm one masthead, one font and two pictures on the first view. Choose another business. The browser should fetch its model and its job in the current theme only.
4. Check real visits when field data is available. Follow [web.dev’s LCP guidance](https://web.dev/articles/optimize-lcp), [font loading advice](https://web.dev/articles/font-best-practices) and [Core Web Vitals definitions](https://web.dev/articles/vitals).
