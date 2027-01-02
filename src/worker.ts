import { handle } from "@astrojs/cloudflare/handler";
import { markdownTwin, prefersMarkdown } from "./lib/negotiate";

type Args = Parameters<typeof handle>;
type Assets = { ASSETS: { fetch(request: Request): Promise<Response> } };

// Cloudflare's own Markdown for Agents needs a paid plan. This serves the
// Markdown files Astro already builds, from the same address as the page.
export default {
  async fetch(request: Request, env: Args[1], context: Args[2]) {
    const url = new URL(request.url);
    const twin = markdownTwin(url.pathname);
    if (!twin || !["GET", "HEAD"].includes(request.method)) return handle(request as Args[0], env, context);

    const assets = (env as unknown as Assets).ASSETS;
    let asset: Response | undefined;
    if (prefersMarkdown(request.headers.get("Accept"))) {
      asset = await assets.fetch(new Request(new URL(twin, url), request));
      // An unknown project has no Markdown file. Send the normal 404 page.
      if (asset.status === 404) asset = undefined;
    }
    const markdown = asset !== undefined;
    asset ??= await assets.fetch(request);
    const response = new Response(asset.body, asset);
    // Caches have to keep the two versions apart.
    response.headers.append("Vary", "Accept");
    if (markdown) response.headers.set("Content-Location", twin);
    return response;
  },
};
