import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { commercialSystems, educationalDemo } from "../src/data/ledger-content";
import { about, inquiry, maintenanceIntro, phases, practices, services } from "../src/data/site-content";

const assets = ".cloudflare/output/v1/workers/default/assets";
const built = existsSync(join(assets, "index.html"));
const read = (name: string) => readFileSync(join(assets, name));
const compressed = (name: string) => gzipSync(read(name)).byteLength;

// Unit tests also run before the first build. Use npx cf build for these checks.
describe.skipIf(!built)("Compiled website", () => {
  it("lists just the canonical homepage and advertises its Markdown alternative", () => {
    const home = "https://delegateops.business/";
    const robots = read("robots.txt").toString();
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain(`Sitemap: ${home}sitemap.xml`);
    expect(read("sitemap.xml").toString().match(/<loc>.*?<\/loc>/g)).toEqual([`<loc>${home}</loc>`]);
    expect(read("llms.txt").toString()).toContain(`${home}index.md`);
    expect(read("index.html").toString()).toContain(`rel="alternate" type="text/markdown" href="${home}index.md"`);
    expect(read("404.html").toString()).not.toContain("index.md");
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
    expect(notFound).toContain('<meta name="robots" content="noindex"');
    expect(html).toContain('<meta property="og:site_name" content="Delegate Ops"');
    expect(html).toContain('<meta property="og:image:alt" content="Delegate Ops logo"');
    const headers = read("_headers").toString();
    expect(headers).toContain(`Link: <${home}index.md>; rel="alternate"; type="text/markdown"`);
    expect(headers).toContain(`Link: <${home}>; rel="canonical"`);
    const llms = read("llms.txt").toString();
    for (const id of ["case-logistics", "case-medical-supplies", "case-auto-repair", "case-construction", "capabilities", "method", "practice", "inquire"]) {
      expect(llms).toContain(`${home}#${id}`);
      expect(html).toContain(`id="${id}"`);
    }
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
      for (const { title, text, record, owner, check, status } of chapters) {
        for (const line of [title, text, record, owner, check, status]) expect(md).toContain(line);
      }
    }
    for (const line of [...services.flat(), ...phases, ...practices.flat(), maintenanceIntro, ...about, ...inquiry]) {
      expect(md).toContain(line);
    }
    const targets = Array.from(md.matchAll(/\(https:\/\/delegateops\.business\/#([\w-]+)\)/g), match => match[1]);
    expect(new Set(targets.filter(id => id.startsWith("story-"))).size).toBe(16);
    expect(targets).toContain("inquire");
    for (const id of targets) expect(html).toContain(`id="${id}"`);
    expect(md).not.toMatch(/mailto:|@|\/api\/|<script/i);
  });

  it("ships the adaptive tab icon and all three theme choices", () => {
    const html = read("index.html").toString();
    expect(html).toContain("/logo/field-notes.svg");
    expect(read("logo/field-notes.svg").toString()).toContain("prefers-color-scheme: dark");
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
    for (const [host, text] of [
      ["pimascor", "Follow a sample shipment"],
      ["irondistrict", "Browse training gear"],
    ]) {
      const link = `href="https://${host}.delegateops.business">${text}</a>`;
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
    for (const id of ["logistics", "medical-supplies", "auto-repair", "construction"]) {
      const story = html.split(`data-story="${id}"`)[1].split("</article>")[0];
      expect(story.includes("<template>")).toBe(id !== "logistics");
      expect(story).toContain('<svg class="drawing"');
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
        const example = passage.split('<div class="example">')[1].split("</div>")[0];
        expect(example).not.toContain("hidden");
        expect(example).toMatch(/class="sample-heading">\s*Example record/);
        expect(example).toContain(`Owner · ${chapter.owner}`);
        for (const value of [chapter.record, chapter.check, chapter.owner, chapter.status]) {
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
      const glyphs = (svg: string) => [...svg.matchAll(/<path id="(wordmark|descriptor)" d="([^"]+)"/g)]
        .map(([, id, data]) => ({ id, commands: data.replace(/-?[\d.]+/g, "#"), points: data.match(/-?[\d.]+/g)!.map(Number) }));
      const before = glyphs(readFileSync(`assets/logo/${source}.svg`, "utf8"));
      const after = glyphs(read(`logo/${output}.svg`).toString());
      expect(before.length).toBeGreaterThan(0);
      expect(after).toHaveLength(before.length);
      before.forEach(({ id, commands, points }, i) => {
        expect(after[i].id).toBe(id);
        expect(after[i].commands).toBe(commands);
        expect(after[i].points.every((value, j) => Math.abs(points[j] - value) <= .050001)).toBe(true);
      });
    }
  });

  it("keeps the opening page under 90 KiB including both visible fonts", () => {
    const html = read("index.html").toString();
    const fonts = new Set(html.match(/\/_astro\/[\w.-]+\.woff2/g));
    expect(fonts.size).toBe(2);
    const fontBytes = [...fonts].reduce((sum, font) => sum + read(font).length, 0);
    const logo = Math.max(compressed("logo/masthead.svg"), compressed("logo/masthead-compact.svg"));
    expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
    const earlyFonts = [...html.matchAll(/<link rel="preload" href="([^"]+\.woff2)"/g)];
    expect(earlyFonts).toHaveLength(1);
    expect(earlyFonts[0][1]).toContain("bricolage-grotesque");
    expect([...fonts].some(font => font.includes("newsreader-latin-600-italic"))).toBe(true);
    for (const family of ["bricolage-grotesque", "newsreader"]) {
      expect(read(`fonts/${family}-OFL.txt`).toString()).toContain("SIL Open Font License");
    }
    const scripts = new Set(html.match(/\/_astro\/[\w.-]+\.js\b/g));
    expect(scripts.size, "the story reader should travel with the HTML").toBe(0);
    expect(html).toContain("do-motion");
    const scriptBytes = [...scripts].reduce((sum, path) => sum + compressed(path), 0);
    const base = compressed("index.html") + logo + compressed("logo/field-notes.svg") + scriptBytes;
    expect(base + fontBytes).toBeLessThan(90 * 1024);
  });
});
