# Delegate Ops Business Support Services

This repository contains the [Delegate Ops website](https://delegateops.business), its logo files and the standards for publishing project stories. Juan Karlo de Guzman founded the practice in the Philippines in December 2024.

## Editing the site

- Start with [the company profile](docs/company-profile.md) for project facts and [the brand guidelines](docs/brand-guidelines.md) for names, voice and demo labels.
- Edit the examples and project descriptions in [ledger-content.ts](src/data/ledger-content.ts). Each example needs to link to its matching project. Keep the four Bridge applications together and list Iron District separately.
- Each chapter needs a short stage label, a record, a responsible person and a question that person checks. The four stages correspond to the drawing states in [StoryIllustration.astro](src/components/StoryIllustration.astro) and [ledger.css](src/styles/ledger.css). Keep the project IDs stable so links from the example records keep working.
- A link such as [the third logistics step](https://delegateops.business/#story-pimascor-3) opens that step with its example record visible. Select a different stage to compare records. Press Escape to return to the illustration. With scripts disabled, each story appears in full.
- [index.astro](src/pages/index.astro) orders the sections. [BaseLayout.astro](src/layouts/BaseLayout.astro) sets page metadata, loads IBM Plex locally and restores the reader’s theme. The [404 page](src/pages/404.astro) uses the same layout.
- Check [DESIGN.md](DESIGN.md) and the [brand bible](docs/brand-bible.html) before changing [site styles](src/styles/ledger.css). Open the brand bible from its directory to see the logo and print examples.
- The source artwork lives in `assets/logo/`. Development and build commands copy it to `public/logo/`. Edit the originals. Edit [field-notes.css](tokens/field-notes.css) for website and brand bible colors. The other exports in `tokens/` cover the original application palette and print references.

## Local checks

Run these commands from the repository root with the project launcher. Install from the lockfile when dependencies change. Build before testing so the privacy checks can inspect generated files.

```sh
jk-sbx-project implement 'timeout 180 npm ci'
jk-sbx-project implement 'timeout 180 npm run check'
jk-sbx-project implement 'timeout 180 npx cf build'
jk-sbx-project implement 'timeout 180 npm test'
jk-sbx-project publish 3000 'npm run dev -- --host 0.0.0.0 --port 3000'
```

Open [localhost:3000](http://localhost:3000). Use `?theme=light` or `?theme=dark` to inspect a theme without changing the saved preference. Stop the local server with `jk-sbx-project stop`.

Check the examples with a keyboard and on a narrow screen. Confirm the project links open the right stories and the demo labels stay visible. Follow the [W3C focus and target guidance](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) and [GOV.UK guidance on optional details](https://design-system.service.gov.uk/components/details/). Use [Core Web Vitals](https://web.dev/articles/vitals) to assess loading, responsiveness and layout stability on the deployed site.

## Contact verification

For local verification, copy `.dev.vars.example` to the ignored `.dev.vars` and use the test values. The browser gets the public configuration from `GET /api/contact-reveal`. The Worker checks the token on `POST /api/contact-reveal` before returning the address. Keep the address out of source, static HTML, client scripts and test output.

## Cloudflare Workers Builds

The site uses Astro with `@astrojs/cloudflare` and Workers Static Assets. For GitHub builds, connect `ItsAdventureTime/delegateops-business` in Workers & Pages and use these settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build | `npx cf build` |
| Production deployment | `npx cf deploy --prebuilt` |
| Preview deployment | `npx cf previews deploy` |

Set these values in the Worker’s Variables and Secrets settings.

- `TURNSTILE_SITE_KEY`: Cloudflare Turnstile widget site key for `delegateops.business`
- `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile secret key validated by `POST /api/contact-reveal`
- `CONTACT_EMAIL`: Inquiry email address returned only after server-side Turnstile verification passes
- `TURNSTILE_HOSTNAMES` *(optional override)*: Comma-separated allowed hostnames (defaults in `cloudflare.config.ts` to `delegateops.business,www.delegateops.business,localhost,127.0.0.1`)
