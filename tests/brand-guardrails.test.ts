import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const rootDir = resolve(__dirname, "..");

function collectFiles(dir: string, exts: string[]): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => full.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

describe("Brand, privacy, and hard-ban guardrails", () => {
  // The phrases stay on the owner's computer, since listing them here would publish them.
  const privatePhrases = resolve(rootDir, "tests/private-phrases.local.json");
  it.skipIf(!existsSync(privatePhrases))("keeps private details out of public source and docs", () => {
    const phrases: string[] = JSON.parse(readFileSync(privatePhrases, "utf8"));
    expect(phrases.length).toBeGreaterThan(0);
    const files = [
      resolve(rootDir, "README.md"),
      resolve(rootDir, "DESIGN.md"),
      ...collectFiles(resolve(rootDir, "docs"), [".md", ".html"]),
      ...collectFiles(resolve(rootDir, "src"), [".ts", ".astro", ".css", ".json"]),
      ...collectFiles(resolve(rootDir, "scripts"), [".js", ".mjs", ".html"]),
      ...collectFiles(resolve(rootDir, "tests"), [".ts"]),
      ...collectFiles(resolve(rootDir, ".cloudflare/output/v1"), [".html", ".md", ".txt"]),
    ];
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      phrases.forEach((phrase, i) => {
        expect(new RegExp(phrase, "i").test(content), `Private phrase ${i + 1} in ${file}`).toBe(false);
      });
    }
  });

  it("enforces Swiss Cool Platinum / Graphite Ledger CSS hard bans in src/styles", () => {
    const cssFiles = collectFiles(resolve(rootDir, "src"), [".css"]);
    expect(cssFiles.length).toBeGreaterThan(0);

    for (const file of cssFiles) {
      const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css, `Banned pure white in ${file}`).not.toMatch(
        /#fff(?:fff)?\b/i
      );
      expect(css, `Banned glare near-white in ${file}`).not.toMatch(
        /#fafafa\b|#f8fafc\b/i
      );
      expect(css, `Banned pure black in ${file}`).not.toMatch(
        /#000(?:000)?\b/i
      );
      expect(css, `Banned gradient in ${file}`).not.toMatch(
        /(?:linear|radial|conic)-gradient\s*\(/i
      );
      expect(css, `Banned glassmorphism blur in ${file}`).not.toMatch(
        /backdrop-filter\s*:/i
      );
    }
  });

  it("keeps personal separation rules and zero hardcoded email addresses in src/", () => {
    const srcFiles = collectFiles(resolve(rootDir, "src"), [
      ".ts",
      ".astro",
      ".css",
    ]);

    let onekarloCount = 0;
    for (const file of srcFiles) {
      const content = readFileSync(file, "utf8");
      expect(content, `whoisjk.me should be omitted in ${file}`).not.toMatch(
        /whoisjk\.me/i
      );
      expect(
        content,
        `howtoshift.work should be omitted in ${file}`
      ).not.toMatch(/howtoshift\.work/i);
      expect(
        content,
        `No raw @delegateops.business email in ${file}`
      ).not.toMatch(/[a-z0-9._%+-]+@delegateops\.business/i);

      const matches = content.match(/https:\/\/onekarlo\.com/g);
      if (matches) onekarloCount += matches.length;
    }

    expect(onekarloCount).toBe(1);
  });

  it("verifies compiled build output has zero email leaks, contract leaks, or banned strings when dist exists", () => {
    const distClient = resolve(rootDir, "dist");
    const cfOut = resolve(rootDir, ".cloudflare/output/v1");
    const scanRoot = existsSync(distClient)
      ? distClient
      : existsSync(cfOut)
        ? cfOut
        : null;

    if (!scanRoot) return;

    const builtFiles = collectFiles(scanRoot, [".html", ".js", ".mjs", ".css"]);
    expect(builtFiles.length).toBeGreaterThan(0);

    let sawFoundingHistory = false;
    let sawEducationalBadge = false;
    let sawSyntheticBadge = false;

    for (const file of builtFiles) {
      const content = readFileSync(file, "utf8");
      expect(content, `Email leaked in ${file}`).not.toMatch(
        /[a-z0-9._%+-]+@delegateops\.business/i
      );
      expect(content, `Direction contract leaked in ${file}`).not.toMatch(
        /Direction contract|unreviewed and undocumented is unfinished/i
      );
      expect(content, `whoisjk.me leaked in ${file}`).not.toMatch(
        /whoisjk\.me/i
      );
      expect(content, `howtoshift.work leaked in ${file}`).not.toMatch(
        /howtoshift\.work/i
      );

      if (file.endsWith(".html")) {
        if (content.includes("started Delegate Ops in the Philippines")) sawFoundingHistory = true;
        const marketing = content.match(/<title>.*?<\/title>|<meta\b[^>]*>|<header\b[^>]*>.*?<\/header>|<h1\b[^>]*>.*?<\/h1>/gis);
        expect((marketing ?? []).join(" ")).not.toMatch(/Philippines|Philippine businesses/i);
        expect(content).not.toContain('"areaServed":"PH"');
        if (content.includes("Synthetic demo workspace")) sawSyntheticBadge = true;
        if (content.includes("Educational storefront demo"))
          sawEducationalBadge = true;
      }
    }

    expect(sawFoundingHistory).toBe(true);
    expect(sawEducationalBadge).toBe(true);
    expect(sawSyntheticBadge).toBe(true);
  });
});
