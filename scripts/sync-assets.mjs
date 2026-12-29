import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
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
