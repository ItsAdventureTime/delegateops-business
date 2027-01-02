# Delegate Ops Business Support Services

I build websites and web apps for businesses worldwide. This site shows how four teams handle everyday decisions, from approving a repair to checking a delivery.

[Visit the website](https://delegateops.business/) · [Browse the screenshots](docs/gallery.md) · [Explore the projects](https://delegateops.business/#work) · [Run a local copy](docs/maintenance.md#run-a-local-copy)

**What did that shipment cost?** Follow one trip along a colored line, from the cash request to the client’s bill. Choose **Who approves it?** to ride to the next stop. At Receipts, check how much of the advance the team still needs to account for.

Each step shows an example record with the person who signs it. **Copy link** gives you an address for that record. **View project** opens the software behind the story.

Pick another industry from the signs and the page switches to that line and its color. Cobalt is Logistics, green is Medical supplies, red is Auto repair and plum is Construction.

The header links to Stories, Projects, Services, Process and About. The arrow in the lower right takes you to the footer and back. For a still page, turn off **Motion** in the header. The site also follows your device’s reduced motion setting.

Have a project in mind? [Find my email address](https://delegateops.business/#inquire) or [connect with me on LinkedIn](https://www.linkedin.com/in/juan-karlo-de-guzman-51b79517/).

Try the [light theme](https://delegateops.business/?theme=light) or the [dark theme](https://delegateops.business/?theme=dark). Use the theme selector at the top right to save a preference or follow your device setting.

<a href="https://delegateops.business/#overview">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/homepage-dark.jpg">
    <img src="docs/homepage.jpg" alt="A thick blue line carries a shipment past four stops, from Budget to Billing, beside three thinner lines for the other industries">
  </picture>
</a>

## Explore a workflow

| Question | Project | Example record |
| --- | --- | --- |
| Do the receipts add up? | [Logistics](https://delegateops.business/#work-logistics) | [Expense reconciliation](https://delegateops.business/#story-logistics-3) |
| Which lot went to the clinic? | [Medical supplies](https://delegateops.business/#work-medical-supplies) | [Delivery record](https://delegateops.business/#story-medical-supplies-4) |
| Who approved the extra repair? | [Auto repair](https://delegateops.business/#work-auto-repair) | [Additional work](https://delegateops.business/#story-auto-repair-3) |
| What can the crew bill for? | [Construction](https://delegateops.business/#work-construction) | [Progress claim](https://delegateops.business/#story-construction-4) |

I’m Juan Karlo de Guzman. I founded Delegate Ops in the Philippines in December 2024. I built these four apps for four companies through one client.

## Try the demos

[Follow a sample shipment](https://pimascor.delegateops.business) from the trip budget to billing. The demo has its own sign-in, uses sample data and simulates email delivery.

[Browse training gear](https://irondistrict.delegateops.business) and see how the total changes when you adjust a quantity. I built this storefront for a college class at no charge. It takes no real orders or payments.

## Read the site as text

The [full Markdown edition](https://delegateops.business/index.md) covers all 16 steps, the sample records and the limits of each demo. Follow a step heading to open its record on the website.

To read just one project, open [Logistics](https://delegateops.business/markdown/logistics.md), [Medical supplies](https://delegateops.business/markdown/medical-supplies.md), [Auto repair](https://delegateops.business/markdown/auto-repair.md), [Construction](https://delegateops.business/markdown/construction.md) or the [Iron District classroom shop](https://delegateops.business/markdown/iron-district.md).

The [agent index](https://delegateops.business/llms.txt) lists all six text files. Astro creates them at build time, so readers can fetch them without a Markdown conversion service. The [sitemap](https://delegateops.business/sitemap.xml) points to the interactive page.

## Inside this repository

Astro builds the website and Markdown files from the same stories. Cloudflare adds [Web Analytics](docs/maintenance.md#check-cloudflare-web-analytics) to the live page. A Worker verifies contact requests before returning the inquiry address.

| If you want to… | Start here |
| --- | --- |
| Read about the work | [Company profile](docs/company-profile.md) |
| Edit a story or run the tests | [Maintenance guide](docs/maintenance.md) |
| See what the browser downloads | [Page speed](docs/performance.md) |
| Understand the layout and motion | [Design guide](DESIGN.md) · [Product brief](PRODUCT.md) |
| See the typeface | [Type samples](docs/brand-bible.html#voice) · [Font file and license](assets/fonts/) |
| Use the logo, colors or writing guidelines | [Brand guidelines](docs/brand-guidelines.md) · [Brand bible](docs/brand-bible.html) |

Open `docs/brand-bible.html` in a browser from a local checkout to see both themes and the type samples. The guide uses the same local font as the website, so you can read it offline.
