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

// Keep the published originals intact. The masthead needs only the ink area.
// An embedded SVG inherits the color scheme of its <img> element.
for (const [source, name, viewBox] of [
  ["logo-horizontal-clean", "masthead", "34 26 460 92"],
  ["logo-compact", "masthead-compact", "22 16 392 68"],
]) {
  const svg = await readFile(resolve(srcDir, source + ".svg"), "utf8");
  const artwork = svg.slice(svg.indexOf('<g id="mark"'));
  if (!artwork.includes('id="wordmark"')) throw new Error("Missing logo artwork in " + source);
  await writeFile(resolve(destDir, name + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <style>
    #descriptor { fill: #3d5260; }
    @media (prefers-color-scheme: dark) {
      #mark path:first-child, #wordmark { fill: #dce2ea; }
      #mark path:last-child { fill: #34d399; }
      #descriptor { fill: #bbd0d6; }
    }
  </style>
  ${artwork}`);
}
