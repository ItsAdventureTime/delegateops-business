import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const rootDir = process.cwd();
const srcDir = resolve(rootDir, "assets/logo");
const destDir = resolve(rootDir, "public/logo");

const filesToCopy = [
  "favicon.svg",
  "logo-mark.svg",
  "logo-compact.svg",
  "logo-horizontal-clean.svg",
  "logo-full.svg",
  "logo-dark.svg",
  "logo-icon.svg",
  "logo-icon-dark.svg",
  "png/logo-icon-512.png",
  "png/logo-icon-dark-512.png",
  "png/favicon-32.png",
  "png/favicon-48.png",
];

await mkdir(resolve(destDir, "png"), { recursive: true });

await Promise.all(
  filesToCopy.map((relPath) =>
    copyFile(resolve(srcDir, relPath), resolve(destDir, relPath))
  )
);

// Match the tab to the browser chrome while retaining the original favicon export.
const favicon = await readFile(resolve(srcDir, "favicon.svg"), "utf8");
await writeFile(resolve(destDir, "field-notes.svg"), favicon.replace("</svg>", `  <style>
    #ground { fill: #dcd5c9; }
    #verified-micro { fill: #913611; }
    @media (prefers-color-scheme: dark) {
      #ground { fill: #151925; }
      #ledger-micro { fill: #e8e4dc; }
      #verified-micro { fill: #ffb67e; }
    }
  </style>
</svg>`));

// Keep the published originals intact. The masthead needs only the ink area.
// An embedded SVG inherits the color scheme of its <img> element.
for (const [source, name, viewBox] of [
  ["logo-horizontal-clean", "masthead", "34 26 460 92"],
  ["logo-compact", "masthead-compact", "22 16 392 68"],
]) {
  const svg = await readFile(resolve(srcDir, source + ".svg"), "utf8");
  // At masthead size, 0.05 viewBox units is less than 0.03 CSS pixels.
  // Round only absolute lettering coordinates. Keep the logo paths exact.
  const artwork = svg.slice(svg.indexOf('<g id="mark"')).replace(
    /(<path id="(?:wordmark|descriptor)" d=")([^"]+)"/g,
    (path, prefix, data) => {
      if (/[^MLHVQCSTZz0-9 .,-]/.test(data)) return path;
      const compact = data.replace(/\d+\.\d+/g, value => String(Math.round(Number(value) * 10) / 10));
      return prefix + compact + '"';
    },
  );
  if (!artwork.includes('id="wordmark"')) throw new Error("Missing logo artwork in " + source);
  await writeFile(resolve(destDir, name + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <style>
    #mark path:last-child { fill: #913611; }
    #descriptor { fill: #434656; }
    @media (prefers-color-scheme: dark) {
      #mark path:first-child, #wordmark { fill: #e8e4dc; }
      #mark path:last-child { fill: #ffb67e; }
      #descriptor { fill: #c0c5d3; }
    }
  </style>
  ${artwork}`);
}
