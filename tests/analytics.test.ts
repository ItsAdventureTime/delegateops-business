import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const beacon = "https://static.cloudflareinsights.com/beacon.min.js";

describe("Cloudflare Web Analytics", () => {
  it("allows only the beacon script paths while retaining the existing connection policy", () => {
    const headers = readFileSync("public/_headers", "utf8");
    const policy = headers.match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1];
    expect(policy).toBeDefined();
    const directives = new Map(policy!.split(";").map(part => {
      const [name, ...sources] = part.trim().split(/\s+/);
      return [name, sources] as const;
    }));
    expect(directives.get("script-src")).toEqual([
      "'self'", "'unsafe-inline'", "https://challenges.cloudflare.com", beacon, `${beacon}/`,
    ]);
    expect(directives.get("connect-src")).toEqual(["'self'", "https://challenges.cloudflare.com"]);
  });

  it("leaves beacon injection to Cloudflare", () => {
    function sourceFiles(dir: string): string[] {
      return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        return entry.isDirectory() ? sourceFiles(path) : /\.(astro|[cm]?[jt]sx?)$/.test(entry.name) ? [path] : [];
      });
    }
    for (const file of sourceFiles("src")) {
      expect(readFileSync(file, "utf8"), file).not.toContain("static.cloudflareinsights.com");
    }
  });
});
