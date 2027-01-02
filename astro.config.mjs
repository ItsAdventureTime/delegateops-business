// Cloudflare runs Astro directly and skips npm's prebuild script.
import "./scripts/sync-assets.mjs";
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://delegateops.business",
  output: "static",
  session: false,
  devToolbar: {
    enabled: false,
  },
  adapter: cloudflare({
    imageService: "passthrough",
  }),
  // Send the small stylesheet with the HTML, so a first visit needs one request less.
  build: { inlineStylesheets: "always" },
  // Bundle the story reader with the page. Both fonts stay separate.
  vite: { build: { assetsInlineLimit: 8192 } },
  compressHTML: true,
});
