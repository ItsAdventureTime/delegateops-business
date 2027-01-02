import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { commercialSystems, educationalDemo } from "../src/data/ledger-content";
import { about, inquiry, linkedInUrl, maintenanceIntro, opening, phases, practices, processIntro, projectIntro, services, site } from "../src/data/site-content";

const assets = ".cloudflare/output/v1/workers/default/assets";
const built = existsSync(join(assets, "index.html"));
const read = (name: string) => readFileSync(join(assets, name));
const compressed = (name: string) => gzipSync(read(name)).byteLength;

// Unit tests also run before the first build. Use npx cf build for these checks.
describe.skipIf(!built)("Compiled website", () => {
  it("lists the homepage and project pages and advertises their Markdown versions", () => {
    const home = "https://delegateops.business/";
    const robots = read("robots.txt").toString();
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain(`Sitemap: ${home}sitemap.xml`);
    expect(read("sitemap.xml").toString().match(/<loc>.*?<\/loc>/g)).toEqual([
      `<loc>${home}</loc>`, ...commercialSystems.map(({ id }) => `<loc>${home}projects/${id}/</loc>`),
    ]);
    expect(read("sitemap.xml").toString().match(/<lastmod>.*?<\/lastmod>/g)).toEqual(Array(5).fill(`<lastmod>${site.updated}</lastmod>`));
    expect(site.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(read("llms.txt").toString()).toContain(`${home}index.md`);
    expect(read("index.html").toString()).toContain(`rel="alternate" type="text/markdown" href="${home}index.md"`);
    expect(read("index.html").toString()).toContain(`rel="sitemap" type="application/xml" href="${home}sitemap.xml"`);
    expect(read("index.html").toString()).not.toMatch(/<a\b[^>]*href="[^"]*(?:\.md|llms\.txt)"/i);
    expect(read("404.html").toString()).not.toContain("index.md");
    expect(read("404.html").toString()).not.toContain('rel="canonical"');
  });

  it("publishes homepage identity and valid discovery links", () => {
    const home = "https://delegateops.business/";
    const html = read("index.html").toString();
    const notFound = read("404.html").toString();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
    expect(blocks).toHaveLength(1);
    const schema = JSON.parse(blocks[0][1]);
    expect(schema).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Delegate Ops",
      alternateName: "Delegate Ops Business Support Services",
      url: home,
      inLanguage: "en",
      publisher: { "@type": "Organization", name: "Delegate Ops Business Support Services" },
    });
    expect(notFound).not.toContain("application/ld+json");
    expect(schema.publisher.areaServed).toBe("Worldwide");
    expect(schema.publisher.founder.sameAs).toBe(linkedInUrl);
    expect(schema.hasPart.url).toBe(home);
    expect(schema.hasPart.about["@id"]).toBe(schema.publisher["@id"]);
    expect(schema.hasPart.hasPart).toEqual(commercialSystems.map(project => ({
      "@type": "WebPage",
      "@id": `${home}projects/${project.id}/#webpage`,
      url: `${home}projects/${project.id}/`,
      name: project.page.heading,
      headline: project.question.join(" "),
    })));
    expect(notFound).toContain('<meta name="robots" content="noindex"');
    expect(html).toContain('<meta property="og:site_name" content="Delegate Ops"');
    const imageUrl = `${home}social/delegate-ops.png`;
    const imageAlt = "Delegate Ops offers custom websites and web apps. A green truck leaves a scale model of a port.";
    for (const [property, value] of Object.entries({
      "og:image": imageUrl, "og:image:type": "image/png", "og:image:width": "1280",
      "og:image:height": "640", "og:image:alt": imageAlt,
    })) expect(html).toContain(`<meta property="${property}" content="${value}"`);
    for (const [name, value] of Object.entries({
      "twitter:card": "summary_large_image", "twitter:image": imageUrl, "twitter:image:alt": imageAlt,
    })) expect(html).toContain(`<meta name="${name}" content="${value}"`);
    const social = read("social/delegate-ops.png");
    expect(social.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    expect(social.readUInt32BE(16)).toBe(1280);
    expect(social.readUInt32BE(20)).toBe(640);
    expect(social.byteLength).toBeLessThan(1_000_000);
    const headers = read("_headers").toString();
    expect(headers).toContain(`Link: <${home}index.md>; rel="alternate"; type="text/markdown"`);
    expect(headers).toContain(`Link: <${home}>; rel="canonical"`);
    const llms = read("llms.txt").toString();
    for (const id of ["case-logistics", "case-medical-supplies", "case-auto-repair", "case-construction", "capabilities", "method", "practice", "inquire"]) {
      expect(llms).toContain(`${home}#${id}`);
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("lists one self-contained Markdown file per project with working links and disclosures", () => {
    const home = "https://delegateops.business/";
    const index = read("llms.txt").toString();
    const html = read("index.html").toString();
    const projects = [...commercialSystems, educationalDemo];
    expect(index.match(/\/markdown\/[\w-]+\.md/g)).toHaveLength(projects.length);
    expect(read("_headers").toString()).toContain("/markdown/*\n  Content-Type: text/markdown; charset=utf-8");
    for (const project of projects) {
      const path = `markdown/${project.id}.md`;
      expect(index).toContain(`[${project.name}](${home}${path})`);
      const md = read(path).toString();
      const url = "page" in project ? `${home}projects/${project.id}/` : home;
      expect(md).toContain(`# [${project.name}](${"page" in project ? url : `${home}#work-${project.id}`})`);
      expect(md.startsWith("---\ntitle: ")).toBe(true);
      expect(md).toContain(`\nurl: "${url}"\nupdated: ${site.updated}\n---\n`);
      expect(md).toContain(home + "index.md");
      expect(md).toContain(project.disclosure);
      expect(md).not.toMatch(/mailto:|@|\/api\/|<script|undefined/i);
      if (project.demo) expect(md).toContain(`[${project.demoAction}](${project.demo.url})`);
      else expect(md).not.toContain(project.demoAction);
      const chapters = "chapters" in project ? project.chapters : [];
      expect(md.match(/#story-/g) ?? []).toHaveLength(chapters.length);
      for (const [i, chapter] of chapters.entries()) {
        expect(md).toContain(`#story-${project.id}-${i + 1})`);
        expect(md).toContain(chapter.text);
      }
      for (const [, anchor] of md.matchAll(/\(https:\/\/delegateops\.business\/#([\w-]+)\)/g)) {
        expect(html).toContain(`id="${anchor}"`);
      }
    }
  });

  it("gives each commercial project a page of its own", () => {
    const home = "https://delegateops.business/";
    const headers = read("_headers").toString();
    const index = read("index.html").toString();
    const seen = new Set<string>();
    for (const project of commercialSystems) {
      const url = `${home}projects/${project.id}/`;
      const md = `${home}markdown/${project.id}.md`;
      const html = read(`projects/${project.id}/index.html`).toString();
      const { heading, description, picture } = project.page;
      expect(index).toContain(`href="/projects/${project.id}/"`);
      expect(html).toContain(`<title>${heading} | Delegate Ops</title>`);
      expect(html).toContain(`<meta name="description" content="${description}"`);
      expect(description.length).toBeLessThanOrEqual(160);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toContain(`<h1>${heading}</h1>`);
      expect(html).toContain(`rel="canonical" href="${url}"`);
      expect(html).toContain(`rel="alternate" type="text/markdown" href="${md}"`);
      expect(html).toContain(`alt="${picture}"`);
      expect(headers).toContain(`/projects/${project.id}/\n  Link: <${md}>; rel="alternate"; type="text/markdown"`);
      expect(headers).toContain(`/markdown/${project.id}.md\n  Link: <${url}>; rel="canonical"`);
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
      expect(schema).toMatchObject({ "@type": "WebPage", url, dateModified: site.updated });
      expect(schema.breadcrumb.itemListElement.map((item: { item: string }) => item.item)).toEqual([home, url]);
      for (const line of [project.disclosure, ...project.story, ...project.chapters.map(({ text }) => text)]) expect(html).toContain(line);
      for (const [, hash] of html.matchAll(/href="\/#([\w-]+)"/g)) expect(index).toContain(`id="${hash}"`);
      if (project.demo) expect(html).toContain(`href="${project.demo.url}"`);
      expect(html.match(/<button\b/g)).toHaveLength(1);
      expect(html).toContain('id="page-end" hidden>');
      expect(html).not.toContain("mailto:");
      seen.add(heading).add(description);
    }
    expect(seen.size).toBe(8);
  });

  it("publishes the same workflows, demo limits and inquiry instructions in Markdown", () => {
    const md = read("index.md").toString();
    const html = read("index.html").toString();
    for (const project of [...commercialSystems, educationalDemo]) {
      for (const line of [project.summary, ...project.story, project.disclosure, ...project.features, ...project.stack]) {
        expect(md).toContain(line);
      }
      if (project.demo) expect(md).toContain(`[${project.demoAction}](${project.demo.url})`);
      else expect(md).not.toContain(project.demoAction);
    }
    for (const { chapters, question } of commercialSystems) {
      expect(md).toContain(question.join(" "));
      expect(html).toContain(`${question[0]} <em>${question[1]}</em>`);
      for (const { title, text, record, owner, check, status, figures } of chapters) {
        for (const line of [title, text, record, owner, check, status]) expect(md).toContain(line);
        for (const [label, value] of figures) expect(md).toContain(`- ${label}: ${value}`);
      }
    }
    for (const line of [opening.headline, opening.text, ...projectIntro, ...services.flat(), ...processIntro, ...phases, ...practices.flat(), maintenanceIntro, ...about, ...inquiry]) {
      expect(md).toContain(line);
    }
    const targets = Array.from(md.matchAll(/\(https:\/\/delegateops\.business\/#([\w-]+)\)/g), match => match[1]);
    expect(new Set(targets.filter(id => id.startsWith("story-"))).size).toBe(16);
    expect(targets).toContain("inquire");
    for (const id of targets) expect(html).toContain(`id="${id}"`);
    expect(md).not.toMatch(/mailto:|@|\/api\/|<script/i);
  });

  it("keeps one scroll button as the only way back to the top", () => {
    const html = read("index.html").toString();
    const nav = html.split('id="page-links"')[1].split("</nav>")[0];
    const header = html.split('<header class="page-head"')[1].split("</header>")[0];
    expect(html).not.toContain("jump-menu");
    expect(html).toContain('class="skip-link" href="#bottom">Skip to footer</a>');
    expect(html.match(/id="page-end"/g)).toHaveLength(1);
    expect(html.split("</footer>")[1]).toContain('<button type="button" id="page-end" hidden>');
    const arrow = html.split('id="page-end"')[1].split("</button>")[0];
    expect(arrow).toContain('<span class="down sr-only">Scroll to bottom</span>');
    expect(arrow).toContain('<span class="up sr-only">Back to top</span>');
    // Ad blockers hide elements by these attributes. See PageArrow.astro.
    expect(arrow).not.toMatch(/aria-label|title=/);
    expect(read("index.html").toString() + commercialSystems.map(({ id }) => read(`projects/${id}/index.html`)).join("")).not.toMatch(/(?:aria-label|title)="[^"]*\btop"/i);
    expect(html).not.toContain('id="page-top"');
    expect(nav.match(/data-section/g)).toHaveLength(5);
    expect([...nav.matchAll(/href="#([^"]+)"/g)].map(match => match[1])).toEqual([
      "overview", "work", "capabilities", "method", "practice",
    ]);
    expect(header).not.toMatch(/<a\b[^>]*href="#inquire"/i);
    expect(header).not.toMatch(/<a\b[^>]*>\s*Contact\s*<\/a>/i);
    const footer = html.split('<footer id="bottom"')[1].split("</footer>")[0];
    expect(footer).toContain('tabindex="-1"');
    expect(footer).not.toContain("<a");
    expect(footer).not.toContain('id="page-end"');
  });

  it("offers the founder’s LinkedIn profile without loading a widget", () => {
    const html = read("index.html").toString();
    const contact = html.split('id="inquire"')[1].split("</section>")[0];
    expect(contact).toContain(`href="${linkedInUrl}"`);
    expect(contact).toContain('class="button linkedin"');
    expect(contact).toContain('aria-label="Connect on LinkedIn"');
    expect(contact).toMatch(/\sConnect\s*<\/a>/);
    expect(contact).toMatch(/class="contact-options"[\s\S]*class="contact-actions"[\s\S]*id="turnstile-widget-slot" hidden[\s\S]*id="revealed-email-container" hidden[\s\S]*id="turnstile-status-msg"[^>]*hidden/);
    expect(read("index.md").toString()).toContain(`[Connect on LinkedIn](${linkedInUrl})`);
    expect(html).not.toMatch(/<(?:script|iframe)\b[^>]*src="[^"]*linkedin/i);
    expect(contact).toContain('src="/linkedin/InBug-White.png"');
    expect(read("linkedin/InBug-White.png").length).toBeGreaterThan(0);
  });

  it("ships the adaptive tab icon and all three theme choices", () => {
    const html = read("index.html").toString();
    expect(html).toContain("/logo/tab-icon.svg");
    expect(read("logo/tab-icon.svg").toString()).toContain("prefers-color-scheme: dark");
    const picker = html.match(/<select id="theme-picker"[^>]*>(.*?)<\/select>/s)?.[1];
    for (const value of ["system", "light", "dark"]) {
      expect(picker).toContain(`value="${value}"`);
    }
  });

  it("keeps industry headings and pairs each demo action with its site in Projects and About", () => {
    const html = read("index.html").toString();
    const project = html.split('id="work-logistics"')[1].split("</details>")[0];
    const summary = project.split("</summary>")[0];
    expect(summary).toContain("Logistics");
    expect(summary).not.toContain("PIMASCOR");
    expect(project).toContain("Synthetic demo workspace");
    const [projects, about] = html.split('id="practice"');
    const practice = about.split("</section>")[0];
    expect(practice).not.toContain("<details");
    expect(practice).toContain('href="#inquire"');
    expect(read("index.md").toString()).toMatch(/\[My engineering background\]\([^)]+\)\s+## What’s slowing you down\?/);
    for (const [address, text] of [
      ["pimascor.delegateops.business", "Follow a sample shipment"],
      ["accustandard.delegateops.business/?view=inventory", "Find stock that expires soon"],
      ["lemans.delegateops.business", "Review a repair estimate"],
      ["irondistrict.delegateops.business", "Browse training gear"],
    ]) {
      const link = `href="https://${address}">${text}</a>`;
      expect(projects).toContain(link);
      expect(about).toContain(link);
    }
    for (const { demo, demoAction } of commercialSystems) {
      if (!demo) expect(html).not.toContain(demoAction);
    }
  });

  it("selects the shipment and its first chapter before scripts run", () => {
    const html = read("index.html").toString();
    expect(html).toContain('<h1 class="service-title">Custom websites and web apps</h1>');
    const selected = html.match(/<article\b[^>]*\bdata-current\b[^>]*>/g) ?? [];
    expect(selected).toHaveLength(1);
    expect(selected[0]).toContain('data-story="logistics"');
    const chapters = html.match(/<div class="chapter"[^>]*>/g) ?? [];
    expect(chapters.every(tag => !tag.includes("hidden"))).toBe(true);
    expect(chapters).toHaveLength(16);
    expect(chapters.filter(tag => tag.includes("data-current"))).toHaveLength(4);
    expect(chapters[0]).toContain("data-current");
  });

  it("connects each story to four passages, their records and the matching project", () => {
    const html = read("index.html").toString();
    const motion = html.split('id="motion-switch"')[1].split("</button>")[0];
    expect(motion).toContain('class="motion-track" aria-hidden="true"');
    expect(html.match(/class="copy-record-status sr-only" role="status"/g)).toHaveLength(1);
    for (const id of ["logistics", "medical-supplies", "auto-repair", "construction"]) {
      const story = html.split(`data-story="${id}"`)[1].split("</article>")[0];
      expect(story).toMatch(/<div class="view" role="img" aria-label="Scale model of [^"]+">/);
      expect(story.match(/class="tag"/g)).toHaveLength(4);
      expect(story.match(/class="button decide" data-result="[^"]+" hidden>/g)).toHaveLength(1);
      expect(story.match(/class="copy-record-link" hidden>Copy link/g)).toHaveLength(4);
      expect(html).toContain(`href="#case-${id}"`);
      for (let step = 1; step <= 4; step++) {
        expect(story).toContain(`id="passage-${id}-${step}"`);
        expect(story).toContain(`id="story-${id}-${step}"`);
        expect(story).toContain(`href="#passage-${id}-${step}"`);
        const passage = story.split('class="chapter"')[step];
        const next = step < 4 ? `passage-${id}-${step + 1}` : `work-${id}`;
        expect(passage).toContain(`href="#${next}"`);
      }
    }
  });

  it("ships the matching example and project link inside every chapter", () => {
    const html = read("index.html").toString();
    for (const { id, name, chapters } of commercialSystems) {
      chapters.forEach((chapter, index) => {
        const passage = html.split(`id="passage-${id}-${index + 1}"`)[1]
          .split(/class="chapter"|<\/article>/)[0];
        const example = passage.split('<div class="example"')[1].split('<div class="paging"')[0];
        expect(example).not.toMatch(/^[^>]*hidden/);
        expect(example).toMatch(/class="sample-heading">\s*Example record/);
        expect(example).toContain(`Owner · ${chapter.owner}`);
        for (const value of [chapter.record, chapter.check, chapter.owner, chapter.status, ...chapter.figures.flat()]) {
          expect(example).toContain(value);
        }
        expect(passage).toContain(`href="#work-${id}"`);
        const projectLink = passage.split(`href="#work-${id}"`)[1].split("</a>")[0];
        expect(projectLink).toContain("View project");
        expect(projectLink).toContain(name);
      });
    }
  });

  it("gives every navigation link a unique destination", () => {
    const html = read("index.html").toString();
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    for (const link of html.matchAll(/<a\b[^>]*\shref="#([^"]+)"/g)) {
      expect(ids.filter(id => id === link[1])).toHaveLength(1);
    }
    expect(html.match(/class="next-section"/g)).toHaveLength(4);
  });

  it("ships both masthead sizes and preloads the font used in the page", () => {
    for (const page of ["index.html", "404.html"]) {
      const html = read(page).toString();
      const font = html.match(/<link rel="preload" href="([^"]+\.woff2)"/)?.[1];
      expect(font).toBeTruthy();
      expect(html.split(font!).length).toBeGreaterThan(2);
      expect(read(font!).length).toBeGreaterThan(0);
      for (const file of ["logo/masthead.svg", "logo/masthead-compact.svg"]) {
        expect(html).toContain("/" + file);
        const lettering = read(file).toString();
        expect(lettering).toContain('id="wordmark"');
        expect(lettering).not.toContain('id="mark"');
      }
    }
  });

  it("keeps the moving mark faithful to the five shapes in the master", () => {
    const master = readFileSync("assets/logo/logo-mark.svg", "utf8");
    const shapes = [...master.matchAll(/ d="([^"]+)"/g)].flatMap(match => match[1].split(/ (?=M )/));
    expect(shapes).toHaveLength(5);
    for (const page of ["index.html", "404.html"]) {
      const marks = read(page).toString().match(/<svg class="ledger-mark"[\s\S]*?<\/svg>/g) ?? [];
      expect(marks).toHaveLength(page === "index.html" ? 2 : 1);
      for (const mark of marks) {
        expect([...mark.matchAll(/ d="([^"]+)"/g)].map(match => match[1])).toEqual(shapes);
      }
    }
  });

  it("retains the lettering outlines in both lightweight mastheads", () => {
    for (const [source, output] of [["logo-horizontal-clean", "masthead"], ["logo-compact", "masthead-compact"]]) {
      const glyphs = (svg: string) => [...svg.matchAll(/<path id="(wordmark|descriptor)" d="([^"]+)"([^>]*)/g)]
        .map(([, id, data, attrs]) => {
          const scale = attrs.includes('transform="scale(.1)"') ? 0.1 : 1;
          const points: number[] = [];
          for (const [, command, args] of data.matchAll(/([MLQlq])([\d. -]+)/g)) {
            const origin = points.length - 2;
            const coords = args.split(" ").map(Number);
            for (const [i, value] of coords.entries()) {
              const delta = command === "q" || command === "l";
              points.push(value * scale + (delta ? points[origin + i % 2] : 0));
            }
          }
          return { id, commands: data.toUpperCase().replace(/-?[\d.]+/g, "#"), points };
        });
      const before = glyphs(readFileSync(`assets/logo/${source}.svg`, "utf8"));
      const after = glyphs(read(`logo/${output}.svg`).toString());
      expect(before.length).toBeGreaterThan(0);
      expect(after).toHaveLength(before.length);
      before.forEach(({ id, commands, points }, i) => {
        expect(after[i].id).toBe(id);
        expect(after[i].commands).toBe(commands);
        expect(after[i].points).toHaveLength(points.length);
        expect(after[i].points.every((value, j) => Math.abs(points[j] - value) <= .050001)).toBe(true);
      });
    }
  });

  it("ships every picture in a day and a night version and loads only the one on show", () => {
    for (const page of ["index.html", "404.html"]) {
      const images = read(page).toString().match(/<img\b[^>]*\/_astro\/[^>]*>/g) ?? [];
      expect(images.length).toBeGreaterThan(0);
      for (const image of images) {
        expect(image).toContain('loading="lazy"');
        for (const [file] of image.matchAll(/\/_astro\/[\w.-]+\.avif/g)) {
          expect(read(file.slice(1)).length, file).toBeLessThan(400 * 1024);
        }
      }
      const count = (theme: string) => images.filter(image => image.includes(`class="${theme}"`)).length;
      expect(count("light")).toBe(count("dark"));
    }
  });

  it("shows a real screen from all four live demos and a record beside every commercial project", () => {
    const html = read("index.html").toString();
    const screens = html.match(/<img class="demo-view"[^>]*>/g) ?? [];
    expect(screens).toHaveLength(4);
    for (const screen of screens) {
      expect(screen).toMatch(/alt="[^"]{20,}"/);
      expect(read(screen.match(/src="\/([^"]+\.avif)"/)![1]).length).toBeLessThan(200 * 1024);
    }
    const glimpses = html.match(/<span class="glimpse" aria-hidden="true">[\s\S]*?Example record/g) ?? [];
    expect(glimpses).toHaveLength(4);
  });

  it("keeps the opening page under 70 KiB with its one font", () => {
    const html = read("index.html").toString();
    const fonts = [...new Set(html.match(/\/_astro\/[\w.-]+\.woff2/g))];
    expect(fonts).toHaveLength(1);
    expect(fonts[0]).toContain("sofia-sans");
    expect(html.match(/<link rel="preload" href="[^"]+\.woff2"/g)).toHaveLength(1);
    expect(read("fonts/sofia-sans-OFL.txt").toString()).toContain("SIL Open Font License");
    expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
    expect(html, "the story reader should travel with the HTML").not.toMatch(/\/_astro\/[\w.-]+\.js\b/);
    expect(html).toContain("do-motion");
    const logo = Math.max(compressed("logo/masthead.svg"), compressed("logo/masthead-compact.svg"));
    const total = compressed("index.html") + logo + compressed("logo/tab-icon.svg") + read(fonts[0]).length;
    expect(total).toBeLessThan(70 * 1024);
  });
});
