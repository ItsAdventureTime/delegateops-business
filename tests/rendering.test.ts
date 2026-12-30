import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";

const assets = ".cloudflare/output/v1/workers/default/assets";
const built = existsSync(join(assets, "index.html"));
const read = (name: string) => readFileSync(join(assets, name));
const compressed = (name: string) => gzipSync(read(name)).byteLength;

// Unit tests also run before the first build. Use npx cf build for these checks.
describe.skipIf(!built)("Compiled website", () => {
  it("selects the shipment and its first chapter before scripts run", () => {
    const html = read("index.html").toString();
    const selected = html.match(/<article\b[^>]*\bdata-current\b[^>]*>/g) ?? [];
    expect(selected).toHaveLength(1);
    expect(selected[0]).toContain('data-story="pimascor"');
    const chapters = html.match(/<div class="chapter"[^>]*>/g) ?? [];
    expect(chapters.every(tag => !tag.includes("hidden"))).toBe(true);
    expect(chapters).toHaveLength(16);
    expect(chapters.filter(tag => tag.includes("data-current"))).toHaveLength(4);
    expect(chapters[0]).toContain("data-current");
  });

  it("connects each story to four passages, their records and the matching project", () => {
    const html = read("index.html").toString();
    for (const id of ["pimascor", "accustandard", "le-mans", "padang"]) {
      const story = html.split(`data-story="${id}"`)[1].split("</article>")[0];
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

  it("keeps the initial homepage under 105 KiB with either masthead", () => {
    const html = read("index.html").toString();
    const fonts = new Set(html.match(/\/_astro\/[\w.-]+\.woff2/g));
    expect(fonts.size).toBe(2);
    const fontBytes = [...fonts].reduce((sum, font) => sum + read(font).length, 0);
    const logo = Math.max(compressed("logo/masthead.svg"), compressed("logo/masthead-compact.svg"));
    expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
    expect(compressed("index.html") + fontBytes + logo).toBeLessThan(105 * 1024);
  });
});
