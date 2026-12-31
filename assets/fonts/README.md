# Delegate Ops type

The website and the offline brand bible share [faces.css](faces.css). Both files come from Fontsource 6.0.3 and carry the SIL Open Font License 1.1.

| Face | Source | Local file | License |
| --- | --- | ---: | --- |
| Bricolage Grotesque, upright 400–800 | [@fontsource-variable/bricolage-grotesque](https://www.npmjs.com/package/@fontsource-variable/bricolage-grotesque/v/6.0.3) | 29,824 bytes | [OFL](../../public/fonts/bricolage-grotesque-OFL.txt) |
| Newsreader, 600 italic | [@fontsource/newsreader](https://www.npmjs.com/package/@fontsource/newsreader/v/6.0.3) | 16,636 bytes | [OFL](../../public/fonts/newsreader-OFL.txt) |

## When the copy needs more characters

Check the new text in both fonts. The subsets cover English and common Latin accents. A missing character can appear in a fallback font even when the rest of the line looks right.

Start from the packages’ original Latin WOFF2 files. The current subsets use FontTools 4.69.1 with Brotli 1.2.1. Keep the license files with the fonts. Pass these options to `fontTools.subset` for both faces.

```text
--flavor=woff2 --no-hinting --layout-features=kern,liga,clig,calt,ccmp,locl,mark,mkmk,tnum --name-IDs=0,1,2,3,4,5,6,13,14,16,17
```

For Bricolage Grotesque use the following range, then restrict the weight axis to `wght=400:800` with `fontTools.varLib.instancer`.

```text
--unicodes=U+0020-007E,U+00A0,U+00A3,U+00A9,U+00AE,U+00B0,U+00B7,U+00C0-00FF,U+0152-0153,U+0178,U+2010-201F,U+2022,U+2026,U+202F,U+2032-2033,U+20AC,U+2122,U+2190-2193,U+2212
```

For Newsreader Italic use this smaller range for headings.

```text
--unicodes=U+0020-003F,U+0041-005A,U+0061-007A,U+00A0,U+00C0-00FF,U+2010-201F,U+2026
```

After a change, check all four questions at phone width and run the [opening download check](../../docs/performance.md#repeat-the-checks).
