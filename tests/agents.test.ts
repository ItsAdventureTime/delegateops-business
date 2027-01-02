import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { markdownTwin, prefersMarkdown } from "../src/lib/negotiate";

describe("Markdown for agents", () => {
  it("pairs the homepage and project pages with their Markdown files", () => {
    expect(markdownTwin("/")).toBe("/index.md");
    expect(markdownTwin("/projects/auto-repair/")).toBe("/markdown/auto-repair.md");
    expect(markdownTwin("/projects/auto-repair")).toBe("/markdown/auto-repair.md");
    for (const path of ["/index.md", "/projects/", "/projects/a/b", "/projects/../x", "/api/contact-reveal"]) {
      expect(markdownTwin(path), path).toBeUndefined();
    }
  });

  it("sends Markdown only to clients that name it", () => {
    for (const accept of ["text/markdown", "text/markdown, text/html, */*", "text/markdown;q=0.9, text/html;q=0.8", "Text/Markdown; charset=utf-8"]) {
      expect(prefersMarkdown(accept), accept).toBe(true);
    }
    for (const accept of [null, "", "*/*", "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "text/html, text/markdown;q=0.5", "text/markdown;q=0"]) {
      expect(prefersMarkdown(accept), String(accept)).toBe(false);
    }
  });

  it("lets search engines and assistants in and points them to the sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("Content-Signal: search=yes, ai-input=yes, ai-train=no");
    expect(robots).toContain("Sitemap: https://delegateops.business/sitemap.xml");
    expect(robots).not.toMatch(/^Disallow: \/$/m);
  });
});
