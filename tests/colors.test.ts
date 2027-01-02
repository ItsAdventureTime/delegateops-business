import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sheet = readFileSync("tokens/through-line.css", "utf8");
const guide = readFileSync("docs/brand-bible.html", "utf8");
const pairs = [...sheet.matchAll(/--bi-([\w-]+): light-dark\((#\w{6}), (#\w{6})\)/g)];

const lines = ["logistics", "medical-supplies", "auto-repair", "construction"];

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(start => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

describe("Line colors", () => {
  it("keeps the printable swatches in sync with the screen colors", () => {
    for (const [, role, light, dark] of pairs) {
      const swatch = guide.split(`data-role="${role}"`)[1]?.split("</button>")[0];
      expect(swatch).toContain(`${light} / ${dark}`.toUpperCase());
    }
  });

  it("keeps the browser bar and web artwork in sync with the palette", () => {
    const layout = readFileSync("src/layouts/BaseLayout.astro", "utf8").toLowerCase();
    const artwork = readFileSync("scripts/sync-assets.mjs", "utf8").toLowerCase();
    const background = pairs.find(pair => pair[1] === "background")!;
    const accent = pairs.find(pair => pair[1] === "logistics")!;
    for (const [i, scheme] of ["light", "dark"].entries()) {
      expect(layout).toContain(`data-scheme="${scheme}" content="${background[i + 2]}"`);
      expect(artwork).toContain(`#ground { fill: ${background[i + 2]};`);
      expect(artwork).toContain(`#verified-micro { fill: ${accent[i + 2]};`);
    }
    const mark = readFileSync("src/components/BrandMark.astro", "utf8");
    expect(mark).toMatch(/class="approval" d=\{paths\[1\]\} fill="var\(--line[^"]*\)"/);
  });

  for (const [index, theme] of ["light", "dark"].entries()) {
    it(`keeps ${theme} text, controls and focus legible`, () => {
      const colors = Object.fromEntries(pairs.map(pair => [pair[1], luminance(pair[index + 2])]));
      function check(fg: string, bg: string, minimum: number) {
        const a = colors[fg] + 0.05;
        const b = colors[bg] + 0.05;
        expect(Math.max(a / b, b / a), `${fg} on ${bg}`).toBeGreaterThanOrEqual(minimum);
      }
      for (const base of ["background", "surface", "surface-alt"]) {
        check("text", base, 7);
        check("focus", base, 3);
        check("text-muted", base, 4.5);
        // Nothing is written in a line color on the shade used for hover.
        for (const line of lines) check(line, base, base === "surface-alt" ? 3 : 4.5);
      }
      for (const line of lines) check("on-line", line, 4.5);
    });
  }
});
