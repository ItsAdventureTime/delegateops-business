// Turns the rendered PNG files into the pictures the site ships. Usage: node encode.mjs <folder from shoot.mjs>
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const from = process.argv[2], to = "assets/scenes", sizes = {};
await mkdir(to, { recursive: true });
// The page colors from tokens/scale-model.css.
const floors = { light: [228, 232, 236], dark: [19, 28, 43] };

// AVIF rounds colors, so the floor can show a faint edge against the page.
// The empty floor fades out over the top and bottom strips. Objects stay solid.
async function fadeFloor(file, floor) {
  const { data, info: { width, height } } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(width * height * 4), strip = height * .08;
  for (let y = 0, i = 0, o = 0; y < height; y++) {
    const fade = Math.min(1, Math.min(y, height - 1 - y) / strip);
    for (let x = 0; x < width; x++, i += 3, o += 4) {
      data.copy(out, o, i, i + 3);
      const away = fade === 1 ? 0 : Math.max(...floor.map((level, c) => Math.abs(data[i + c] - level)));
      out[o + 3] = fade === 1 ? 255 : Math.round(255 * Math.max(fade, Math.min(1, away / 24)));
    }
  }
  return { data: out, raw: { width, height, channels: 4 } };
}

const places = JSON.parse(await readFile(join(from, "places.json"), "utf8"));
for (const file of (await readdir(from)).filter(name => name.endsWith(".png")).sort()) {
  const name = file.slice(0, -4), id = name.replace(/-(light|dark)$/, ""), image = sharp(join(from, file)), { width, height } = await image.metadata();
  if (places[id]) {
    const { data, raw } = await fadeFloor(join(from, file), floors[name.slice(id.length + 1)]);
    for (const w of [1440, 2880, 4320]) await sharp(data, { raw }).resize(w).avif({ quality: 62, effort: 3 }).toFile(join(to, `${name}-${w}.avif`));
  } else {
    const w = id.endsWith("-job") ? width : Math.min(width, /^(project-|gear|meeting)/.test(id) ? 2400 : 1400);
    // The faintest rim of a shadow would show as the edge of a box.
    const solid = image.linear([1, 1, 1, 255 / 243], [0, 0, 0, -12]);
    await solid.clone().resize(w).avif({ quality: 64, effort: 4 }).toFile(join(to, name + ".avif"));
    if (w > 1400) await solid.clone().resize(1200).avif({ quality: 64, effort: 4 }).toFile(join(to, name + "-1200.avif"));
    sizes[id] = [w, Math.round(height * w / width)];
  }
}
await writeFile("src/data/scenes.json", JSON.stringify({ places, sizes }, null, 2) + "\n");
