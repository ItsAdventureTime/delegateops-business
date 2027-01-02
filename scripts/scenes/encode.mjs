// Turns the rendered PNG files into the pictures the site ships. Usage: node encode.mjs <folder from shoot.mjs>
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const from = process.argv[2], to = "assets/scenes", sizes = {};
await mkdir(to, { recursive: true });
const places = JSON.parse(await readFile(join(from, "places.json"), "utf8"));
for (const file of (await readdir(from)).filter(name => name.endsWith(".png")).sort()) {
  const name = file.slice(0, -4), id = name.replace(/-(light|dark)$/, ""), image = sharp(join(from, file)), { width, height } = await image.metadata();
  if (places[id]) {
    for (const w of [1440, 2880, 4320]) await sharp(join(from, file)).resize(w).avif({ quality: 62, effort: 3 }).toFile(join(to, `${name}-${w}.avif`));
  } else {
    const w = id.endsWith("-job") ? width : Math.min(width, id.startsWith("project-") ? 1600 : 1000);
    // The faintest rim of a shadow would show as the edge of a box.
    await image.linear([1, 1, 1, 255 / 243], [0, 0, 0, -12]).resize(w).avif({ quality: 64, effort: 4 }).toFile(join(to, name + ".avif"));
    sizes[id] = [w, Math.round(height * w / width)];
  }
}
await writeFile("src/data/scenes.json", JSON.stringify({ places, sizes }, null, 2) + "\n");
