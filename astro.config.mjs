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
  compressHTML: true,
});
