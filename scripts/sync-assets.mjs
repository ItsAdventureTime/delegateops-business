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

// The logo masters use absolute moves, lines and quadratic curves. Round each
// point once, then encode short offsets in tenths so errors never accumulate.
function compactLettering(path, prefix, data) {
  if (!/^(?:[ML]-?[\d.]+ -?[\d.]+|Q-?[\d.]+ -?[\d.]+ -?[\d.]+ -?[\d.]+|Z)+$/.test(data)) return path;
  let x = 0, y = 0;
  const compact = data.replace(/([MLQ])([^MLQZ]+)/g, (_, command, args) => {
    const points = args.split(" ").map(value => Math.round(Number(value) * 10));
    const move = command === "M";
    const offsets = move ? points : points.map((v, i) => v - (i % 2 ? y : x));
    [x, y] = points.slice(-2);
    return (move ? command : command.toLowerCase()) + offsets.join(" ");
  });
  return prefix + compact + '" transform="scale(.1)"';
}

// Keep the published originals intact. The masthead needs only the ink area.
// An embedded SVG inherits the color scheme of its <img> element.
for (const [source, name, viewBox] of [
  ["logo-horizontal-clean", "masthead", "34 26 460 92"],
  ["logo-compact", "masthead-compact", "22 16 392 68"],
]) {
  const svg = await readFile(resolve(srcDir, source + ".svg"), "utf8");
  // At masthead size, 0.05 viewBox units is less than 0.03 CSS pixels.
  // The moving mark is already inline. Leave its space in the viewBox.
  const artwork = svg.slice(svg.indexOf('<path id="wordmark"')).replace(
    /(<path id="(?:wordmark|descriptor)" d=")([^"]+)"/g,
    compactLettering,
  );
  if (!artwork.includes('id="wordmark"')) throw new Error("Missing logo artwork in " + source);
  await writeFile(resolve(destDir, name + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <style>
    #descriptor { fill: #434656; }
    @media (prefers-color-scheme: dark) {
      #wordmark { fill: #e8e4dc; }
      #descriptor { fill: #c0c5d3; }
    }
  </style>
  ${artwork}`);
}
