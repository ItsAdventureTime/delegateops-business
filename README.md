# Delegate Ops Business Support Services

Official brand assets, design tokens, and production web application for **Delegate Ops Business Support Services** (`Delegate Ops`), a founder-led business operations and software practice established by Juan Karlo de Guzman in the Philippines.

Always write the short name as two words: **Delegate Ops**. Earlier proposals, technical configs, and certificates used `DelegateOps` or `DOS`; keep those spellings only when quoting historical filenames or records verbatim.

## What is in this repository

- `DESIGN.md`: Plain-text design rules for web pages, application headers, and printed business documents. Coding agents read this file directly.
- `assets/logo/`: Vector SVGs and PNG exports for the **Swiss & GDS Workflow Ledger** mark, lockups, app tiles, favicons, and misuse examples.
- `tokens/`: Audited sRGB, OKLCH, and CIELAB D50 color definitions (`palette.json`, `tokens.css`, `tokens.dtcg.json`, `tailwind.palette.js`, `palette.gpl`, and `swatches.html`).
- `docs/brand-bible.html`: Self-contained interactive brand book with light and dark modes, non-sepia paper stock comparison, 16px scale checks, and print-to-PDF layout rules.
- `docs/brand-guidelines.md`: Written manual covering naming, tone, subdomain disclosures, and document templates.
- `docs/company-profile.md`: Public-safe historical overview of the practice, its seven-phase delivery method, and its application portfolio.

## Visual summary

The mark draws the three parts of the practice on a 120-unit grid: a left vertical audit margin and three horizontal workflow bars (*operations discovery*, *working software*, and *managed infrastructure*) that form a geometric `D`, paired with a green approval block (`#065F46`) on the middle row.

Background surfaces avoid both pure digital white (`#FFFFFF`) and yellow-beige sepia tints. The default light ground is **Swiss Cool Platinum** (`#ECEFF2`, `oklch(0.951 0.005 245)`), which keeps chroma low (`0.005`) and leans cool (`245°`) so pages read like matte silver-gray paper rather than aged parchment or a glaring white lightbox. Dark surfaces use **Graphite Ledger** (`#11161D`) with **Platinum Mist** ink (`#DCE2EA`).

## Quick usage

Import `tokens/tokens.css` in web projects to pick up semantic roles for both themes:

```css
@import "./tokens/tokens.css";

body {
  background-color: var(--bi-background);
  color: var(--bi-text);
  font-family: var(--font-sans);
}
```

Open `docs/brand-bible.html` in any browser to inspect all logo files, contrast ratios, subdomain headers, and A4 proposal layouts offline.

## Website development & Cloudflare Workers Builds

The root website (`https://delegateops.business`) is built with **Astro**, **`@astrojs/cloudflare`**, and **Cloudflare CLI (`cf` 1.0)** using **Cloudflare Workers Static Assets** and a server-side **Cloudflare Turnstile** email-reveal endpoint (`/api/contact-reveal`).

### Local container workflow

Copy `.dev.vars.example` to `.dev.vars` (gitignored) to test the Turnstile reveal flow locally with Cloudflare's dummy test keys, then run checks inside the project container:

```bash
npm test
npm run check
npx cf build
```

### Cloudflare Workers Builds (GitHub auto-deploy)

Connect `ItsAdventureTime/delegateops-business` in **Cloudflare Dashboard → Compute (Workers & Pages) → Create application → Workers → Import a repository**:

- **Production branch**: `main`
- **Build command**: `npx cf build`
- **Deploy command**: `npx cf deploy --prebuilt`
- **Preview command**: `npx cf previews deploy`

Configure the following Worker Secrets under **Settings → Variables and Secrets**:

- `TURNSTILE_SITE_KEY`: Cloudflare Turnstile widget site key for `delegateops.business`
- `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile secret key validated by `POST /api/contact-reveal`
- `CONTACT_EMAIL`: Inquiry email address returned only after server-side Turnstile verification passes
- `TURNSTILE_HOSTNAMES` *(optional override)*: Comma-separated allowed hostnames (defaults in `cloudflare.config.ts` to `delegateops.business,www.delegateops.business,localhost,127.0.0.1`)
