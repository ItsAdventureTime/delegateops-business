# Brand guidelines: Delegate Ops Business Support Services

Practical rules for using the **Delegate Ops** name, logo, colors, typefaces, and domain disclosures across web pages, software demonstrations, and client documents.

## 1. Naming and written voice

Use **Delegate Ops Business Support Services** in formal headers, contracts, proposals, and footers. Use **Delegate Ops** everywhere else. Always keep the space between `Delegate` and `Ops`.

Older records from 2025 and 2026 contain the single-word spelling `DelegateOps` and the three-letter abbreviation `DOS`. Both refer to the same business, but neither should appear on new work except when quoting an archived filename or document title word for word.

### How we write to clients

Delegate Ops works with small and medium-sized business owners, managers, and operational staff. Write in plain English that explains how daily work moves through a company:

1. Name the operational problem first (for example, shipment expenses tracked across separate spreadsheets, or purchase approvals buried in chat threads).
2. State how that problem affects daily work, cash visibility, or audit history.
3. Explain what the software or process change does and who owns each step.
4. State clearly what Delegate Ops maintains after handover (hosting, database backups, updates, and troubleshooting) and what stays with the client's team.

### Claims and accuracy rules

- Address or credit the founder as **Juan Karlo de Guzman** (Founder and Product Engineer).
- Keep the founder-led structure honest. Do not imply separate departments, staff teams, or branch offices.
- Describe the 2026 commercial software work accurately as **one client relationship, four companies, and four custom business applications** (developed through the engagement with Bridge Consulting Inc. and Bridge PH). Do not describe those four companies as four separately acquired clients.
- Do not imply that Delegate Ops currently takes new clients unless Juan Karlo confirms active operations.
- Keep historical pricing figures and payment matters out of public pages, case studies, and marketing documents.
- Distinguish working features from demonstration simulations or scoped previews. Do not claim external accounting certification, regulatory approval, or formal security audits without supporting records.

## 2. The Swiss & GDS Workflow Ledger mark

The mark sits on a `120 × 120` coordinate grid and uses two solid colors:

- **Deep Ledger Slate** (`#0F172A` on light grounds, `#DCE2EA` on dark grounds) forms a left vertical audit spine (`16` units wide) and three horizontal workflow bars (`20` units tall, separated by `12`-unit row gaps). The outer right curves of the top and bottom bars (`radius 20`) trace the silhouette of a capital `D`.
- **Stewardship Emerald** (`#065F46` on light grounds, `#34D399` on dark grounds) fills the `16 × 20` verified-status block on the middle row, separated from the middle workflow bar by an `8`-unit vertical channel.

Together, the three rows stand for the three parts of the practice: understanding how a business operates, building software around real responsibilities, and running the infrastructure that keeps those systems dependable. Because every part is separated by open negative space (`8` to `12` units), the mark keeps its full structure when printed in a single color.

### Choosing the right logo file

| File | When to use it | Minimum width |
|---|---|---|
| `assets/logo/logo-full.svg` | Cover pages, presentation title slides, primary hero headers | `220px` / `58mm` |
| `assets/logo/logo-horizontal-clean.svg` | Proposals, statements of work, document headers, standard web headers | `160px` / `42mm` |
| `assets/logo/logo-stacked.svg` | Centered cover sheets and square layouts | `150px` / `40mm` |
| `assets/logo/logo-compact.svg` | App navigation bars and tight mobile headers (`Delegate Ops` + mark only) | `110px` / `29mm` |
| `assets/logo/logo-wordmark.svg` | Typographic header where the symbol already appears nearby | `110px` / `29mm` |
| `assets/logo/logo-mark.svg` | Standalone symbol at medium and large sizes (`32px` and up) | `32px` / `9mm` |
| `assets/logo/favicon.svg` | Browser tabs and `16×16px` micro icons | `16px` |
| `assets/logo/logo-icon.svg` / `logo-icon-dark.svg` | `512×512` PWA icon, GitHub organization avatar, and portal badge | `32px` |
| `assets/logo/logo-dark.svg` | Headers on Graphite Ledger (`#11161D`) or dark slate surfaces | `160px` / `42mm` |
| `assets/logo/logo-mono-ink.svg` / `logo-mono-light.svg` | Single-color printing, stamps, embossing, and laser engraving | `110px` / `29mm` |

### Clear space and logo misuses

Leave clear space around the lockup equal to at least the cap-height of the capital `D` in `Delegate Ops` (or half the height of the symbol when using `logo-mark.svg` alone).

Avoid six common mistakes, including two specific to this mark:

1. Do not close or fill the `8px` and `12px` channels between the audit spine, the three horizontal bars, and the emerald approval block (`assets/logo/misuse-1-filled-gaps.svg`).
2. Do not remove the space in `Delegate Ops` to revert to `DelegateOps` (`assets/logo/misuse-2-unspaced-name.svg`).
3. Do not place the light-mode mark on glaring pure white (`#FFFFFF`) or yellowed sepia paper (`#E5DFD0`).
4. Do not add gradients, drop shadows, outer glows, or bevels to the paths.
5. Do not stretch, skew, or rotate the lockup, or re-typeset the wordmark in an unapproved font.
6. Do not swap the emerald approval block to low-contrast neon green or red-on-slate combinations that fail WCAG contrast.

## 3. Why our backgrounds avoid pure white and sepia

Pure digital white (`#FFFFFF`) creates harsh glare on modern displays, while warm yellow-ochre paper tints (`hue 75°–95°` with `chroma > 0.01`) look like aged sepia newsprint.

System II solves both problems with **Swiss Cool Platinum** (`#ECEFF2`, `oklch(0.951 0.005 245)`). Its lightness sits noticeably below pure white (`relative luminance 0.871` vs `1.000`), and its tiny cool-blue chroma (`0.005` at `245°`) neutralizes yellow cast so surfaces look like clean matte architectural paper.

When an application or printed sheet needs a slightly different neutral temperature without drifting into white or sepia, only two calibrated alternatives are permitted:

- **Gallery Matte Chalk** (`#EDEDEB`, `oklch(0.946 0.002 105)`): near-achromatic matte plaster (`2`-point RGB spread).
- **Sage Quartz Mist** (`#E9EFEC`, `oklch(0.946 0.008 164)`): cool mineral paper tinted lightly toward Stewardship Emerald.

For print production, match against the CIELAB D50 values recorded in `tokens/palette.json` and request ICC-profiled CMYK or spot ink proofs from your printer for the chosen uncoated paper stock.

## 4. Domain boundaries and demo disclosures

`delegateops.business` represents the business practice and its software portfolio. Keep it separate from Juan Karlo's individual sites:

- `onekarlo.com`: personal career portfolio and employment profile
- `whoisjk.me`: personal non-commercial website
- `howtoshift.work`: independent career-support initiative for Filipinos (not a Delegate Ops product or subsidiary)

When publishing or screenshotting demonstration apps under `*.delegateops.business`, show the endorsement bar and exact status label:

- `pimascor.delegateops.business`: **PIMASCOR | by Delegate Ops** with badge `Synthetic demo workspace`
- `irondistrict.delegateops.business`: **Iron District | by Delegate Ops** with badge `Educational storefront demo` (kept separate from the four commercial applications built under Bridge Consulting Inc.)
- `sign.delegateops.business`: historical Documenso document-signing environment
