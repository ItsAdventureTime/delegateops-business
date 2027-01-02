# Delegate Ops type

The website and the offline brand bible share [faces.css](faces.css) and one typeface.

| Face | Source | Local file | License |
| --- | --- | ---: | --- |
| Sofia Sans, upright 400–900 | [@fontsource-variable/sofia-sans 6.0.1](https://www.npmjs.com/package/@fontsource-variable/sofia-sans/v/6.0.1) | 21,424 bytes | [OFL 1.1](../../public/fonts/sofia-sans-OFL.txt) |

## When the copy needs more characters

The subset covers English and common Latin accents. A missing character can appear in a fallback font even when the rest of the line looks right.

Start from the package’s original Latin WOFF2 file. Restrict the weight axis to `wght=400:900` with `fontTools.varLib.instancer`, then pass these options to `fontTools.subset`. The current file uses FontTools 4.69.1 with Brotli 1.2.1.

```text
--flavor=woff2 --no-hinting --layout-features=kern,liga,clig,calt,ccmp,locl,mark,mkmk,tnum --name-IDs=0,1,2,3,4,5,6,13,14,16,17
```

```text
--unicodes=U+0020-007E,U+00A0,U+00A3,U+00A9,U+00AE,U+00B0,U+00B7,U+00C0-00FF,U+0152-0153,U+0178,U+2010-2015,U+2018-201E,U+2022,U+2026,U+202F,U+20AC,U+2122,U+2190-2193,U+2212
```

Keep the license file with the font. After a change, check all four questions at phone width and run the [opening download check](../../docs/performance.md#repeat-the-checks).
