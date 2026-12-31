import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { commercialSystems } from "../src/data/ledger-content";

const assets = ".cloudflare/output/v1/workers/default/assets";
const built = existsSync(join(assets, "index.html"));
const read = (name: string) => readFileSync(join(assets, name));
const compressed = (name: string) => gzipSync(read(name)).byteLength;

// Unit tests also run before the first build. Use npx cf build for these checks.
describe.skipIf(!built)("Compiled website", () => {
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
        expect(read(file).toString()).toContain('id="wordmark"');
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

  it("keeps the homepage under 90 KiB at first load and 105 KiB with both fonts", () => {
    const html = read("index.html").toString();
    const fonts = new Set(html.match(/\/_astro\/[\w.-]+\.woff2/g));
    expect(fonts.size).toBe(2);
    const fontBytes = [...fonts].reduce((sum, font) => sum + read(font).length, 0);
    const logo = Math.max(compressed("logo/masthead.svg"), compressed("logo/masthead-compact.svg"));
    expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
    const earlyFonts = [...html.matchAll(/<link rel="preload" href="([^"]+\.woff2)"/g)];
    expect(earlyFonts).toHaveLength(1);
    const scripts = new Set(html.match(/\/_astro\/[\w.-]+\.js\b/g));
    const scriptBytes = [...scripts].reduce((sum, path) => sum + compressed(path), 0);
    const base = compressed("index.html") + logo + compressed("logo/field-notes.svg") + scriptBytes;
    expect(base + read(earlyFonts[0][1]).length).toBeLessThan(90 * 1024);
    expect(base + fontBytes).toBeLessThan(105 * 1024);
  });
});
