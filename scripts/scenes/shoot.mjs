// Renders every scene to PNG in both themes.
// node scripts/scenes/shoot.mjs <output folder> [width] [passes] [only,these]
// Needs three and playwright: npm install --no-save three@0.188.0 playwright
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [, , out, width = 1440, passes = 24, only = ""] = process.argv;
const here = dirname(fileURLToPath(import.meta.url));
const three = process.env.THREE_DIR ?? join(here, "../../node_modules/three/build");
const font = join(here, "../../assets/fonts/sofia-sans-latin-wght-normal.woff2");
const wanted = id => !only || only.split(",").includes(id);
const types = { ".js": "text/javascript", ".html": "text/html" };

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  try {
    const file = await readFile(pathname === "/font.woff2" ? font : join(pathname.startsWith("/three.") ? three : here, pathname));
    response.writeHead(200, { "content-type": types[extname(pathname)] ?? "text/plain" }).end(file);
  } catch {
    response.writeHead(404).end();
  }
}).listen(4188);

const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright").then(module => module.default ?? module);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const save = (name, { image }) => writeFile(join(out, name + ".png"), Buffer.from(image.split(",")[1], "base64"));
const places = {};

try {
  await mkdir(out, { recursive: true });
  for (const theme of (process.env.THEMES ?? "light,dark").split(",")) {
    const page = await browser.newPage();
    page.setDefaultTimeout(600_000);
    page.on("pageerror", error => console.error(String(error)));
    await page.goto(`http://localhost:4188/index.html?theme=${theme}`);
    await page.waitForFunction("window.ready", null, { timeout: 20_000 });
    const names = await page.evaluate("window.names");
    const render = (kind, id, size) =>
      page.evaluate(([kind, id, size, passes]) => window[kind](id, size, passes), [kind, id, size, Number(passes)]);

    for (const id of names.places.filter(wanted)) {
      const place = await render("place", id, Number(width));
      const job = await render("job", id, Number(width));
      await save(`${id}-${theme}`, place);
      await save(`${id}-job-${theme}`, job);
      places[id] = { looks: place.looks, stops: place.stops, pins: place.pins, job: job.box };
      console.log(id, theme);
    }
    for (const id of names.items.filter(wanted)) {
      await save(`${id}-${theme}`, await render("item", id, Math.round(width / 2)));
      console.log(id, theme);
    }
    await page.close();
  }
  await writeFile(join(out, "places.json"), JSON.stringify(places, null, 1));
} finally {
  await browser.close();
  server.close();
}
