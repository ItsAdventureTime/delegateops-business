# Design system: Delegate Ops Business Support Services

Visual and editorial rules for `delegateops.business`, endorsed demonstration subdomains, and commercial documents. Every interface or document built for Delegate Ops follows these tokens and constraints.

## 1. Identity and naming

- Full business name: **Delegate Ops Business Support Services**
- Short brand name: **Delegate Ops** (two words, separated by a standard space in every heading, logo lockup, navigation bar, and paragraph)
- Historical aliases: `DelegateOps` and `DOS` appear in older files from 2025 and 2026. Do not use them on new pages or templates.
- Primary tagline: **Delegate Better. Operate Smarter.**
- Operating thesis: **Understand the work. Build the system.**

## 2. Aesthetic direction: Swiss & GDS Workflow Ledger

Delegate Ops builds operational software and workflow documentation for small and medium-sized businesses (typically teams of 4–9 management and operational users). Layouts combine the International Typographic Style (12-column grid, 4px/8px spacing steps, flush-left text, hairline rules) with UK Government Digital Service clarity (plain business language, visible approval states, high contrast, zero decorative clutter).

### Hard bans

- No pure white (`#FFFFFF`) or near-white glare (`#FAFAFA`, `#F8FAFC`) on backgrounds, cards, inputs, or negative-space logo knockouts.
- No yellow-ochre or sepia paper tints (avoid warm hues around `75°–95°` above `0.005` chroma, which look like yellowed newsprint on modern screens).
- No pure black (`#000000`) backgrounds or text.
- No gradients, drop-shadow halos, glassmorphism blur decorations, or uppercase eyebrow kickers above section headings.
- No invented staff counts, departments, offices, unverified compliance badges, or unconfirmed client-intake claims.

## 3. Color tokens (OKLCH and sRGB)

Colors are anchored in cool-neutral architectural paper (`H = 245°`, `C = 0.003–0.014`) paired with Deep Ledger Slate ink and Stewardship Emerald status verification.

### Light theme (Swiss Cool Platinum)

| Role | Token | Hex | OKLCH | Contrast vs ground |
|---|---|---|---|---|
| Page background | `--bi-background` | `#ECEFF2` | `oklch(0.951 0.005 245)` | Ground (`rel_lum 0.871`) |
| Card / raised surface | `--bi-surface` | `#F3F5F7` | `oklch(0.968 0.003 245)` | Subtle tonal step, below `#FFFFFF` |
| Well / inset surface | `--bi-surface-alt` | `#E1E6EC` | `oklch(0.923 0.008 245)` | Table headers, code wells |
| Primary ink | `--bi-text` | `#0F172A` | `oklch(0.208 0.040 265)` | `15.65:1` (WCAG AAA) |
| Muted ink | `--bi-text-muted` | `#334155` | `oklch(0.372 0.039 257)` | `8.76:1` (WCAG AAA) |
| Brand primary | `--bi-primary` | `#0F172A` | `oklch(0.208 0.040 265)` | `15.65:1` (WCAG AAA) |
| Verified accent | `--bi-accent` | `#065F46` | `oklch(0.432 0.086 164)` | `6.58:1` on `#ECEFF2` (WCAG AA) |
| Structural border | `--bi-border` | `#C5CED8` | `oklch(0.848 0.014 245)` | Hairline `1px` dividers |
| Focus ring | `--bi-focus` | `#046C4E` | `oklch(0.468 0.095 164)` | `5.62:1` on `#ECEFF2` (`> 3:1`) |

### Dark theme (Graphite Ledger)

| Role | Token | Hex | OKLCH | Contrast vs ground |
|---|---|---|---|---|
| Page background | `--bi-background` | `#11161D` | `oklch(0.198 0.014 245)` | Ground (`rel_lum 0.018`) |
| Card / raised surface | `--bi-surface` | `#171E27` | `oklch(0.236 0.016 245)` | Tonal container |
| Well / inset surface | `--bi-surface-alt` | `#0C1016` | `oklch(0.168 0.012 245)` | Inset code and data |
| Primary ink | `--bi-text` | `#DCE2EA` | `oklch(0.908 0.011 245)` | `12.64:1` (WCAG AAA) |
| Muted ink | `--bi-text-muted` | `#94A3B8` | `oklch(0.711 0.035 256)` | `6.82:1` (WCAG AA) |
| Verified accent | `--bi-accent` | `#34D399` | `oklch(0.773 0.153 163)` | `9.41:1` on `#11161D` (WCAG AAA) |
| Structural border | `--bi-border` | `#273240` | `oklch(0.312 0.022 245)` | `1px` container border |

### Functional workflow states

Never communicate status by color alone; pair every status color with a clear text label (`Approved`, `Pending review`, `Needs revision`, `Archived`).

- Approved / healthy: `#065F46` text on `#D5EAE2` pill (light) / `#34D399` on `#112E26` (dark)
- Pending review: `#7C3A0A` text on `#EADCC9` pill (light) / `#FBBF24` on `#2D2110` (dark)
- Exception / rejected: `#881616` text on `#EAD4D4` pill (light) / `#F87171` on `#2E1518` (dark)
- Synthetic or educational demo badge: `#1E3A8A` text on `#D6E0EE` pill (light)

## 4. Typography

Use the **IBM Plex** open-source superfamily (SIL Open Font License 1.1) with system metric fallbacks so offline documents and SVGs render cleanly without network requests.

- Sans (`--font-sans`): `'IBM Plex Sans', 'Avenir Next', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif`
- Mono (`--font-mono`): `'IBM Plex Mono', 'SF Mono', 'JetBrains Mono', 'Menlo', monospace`

### Type scale and rules

- Display (`--text-display`): `2.75rem` (44px), weight `700`, line-height `1.08`, tracking `-0.025em`, `text-wrap: balance`
- Page title (`--text-h1`): `2rem` (32px), weight `600`, line-height `1.16`, tracking `-0.02em`, `text-wrap: balance`
- Section heading (`--text-h2`): `1.375rem` (22px), weight `600`, line-height `1.25`, tracking `-0.015em`, sentence case
- Subsection (`--text-h3`): `1.0625rem` (17px), weight `600`, line-height `1.35`
- Body prose (`--text-body`): `1rem` (16px), weight `400`, line-height `1.55` (`1.62` on dark theme), measure `60–72ch`, `text-wrap: pretty`
- Tables and financial numbers: set `font-variant-numeric: tabular-nums` on every table, ledger column, date, and cost figure.

## 5. Logo system and spatial rules

All logo files derive from `assets/logo/logo-mark.svg` (`viewBox="0 0 120 120"`), using identical `<path d="...">` coordinates across lockups:

- Clear space: minimum `0.5x` mark height around standalone icons, or `1x` cap-height of the `D` in `Delegate Ops` around full lockups.
- Minimum sizes:
  - Full signature lockup (with descriptor and tagline): `220px` wide (`58mm` in print)
  - Workhorse horizontal lockup (with `BUSINESS SUPPORT SERVICES`, no tagline): `160px` wide (`42mm` in print)
  - Compact lockup (`Delegate Ops` + mark only): `110px` wide (`29mm` in print)
  - Standalone mark and simplified favicon (`assets/logo/favicon.svg`): down to `16×16px` (`5mm` in print)

## 6. Subdomain and brand boundary rules

- Keep `delegateops.business` visually and editorially separate from `onekarlo.com` (career portfolio), `whoisjk.me` (personal site), and `howtoshift.work` (independent career initiative).
- Every public demonstration subdomain under `*.delegateops.business` includes a top endorsement bar naming `Delegate Ops` alongside an explicit environment badge:
  - `pimascor.delegateops.business`: label as `Synthetic demo workspace`
  - `irondistrict.delegateops.business`: label as `Educational storefront demo`
