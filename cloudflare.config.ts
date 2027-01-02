import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "delegateops-business",
    compatibilityDate: "2026-12-29",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    assets: {
      notFoundHandling: "404-page",
      // Pages with a Markdown version. Everything else is served without the Worker.
      runWorkerFirst: ["/api/*", "/", "/projects/*"],
    },
    env: {
      TURNSTILE_SITE_KEY: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      CONTACT_EMAIL: bindings.secret(),
      TURNSTILE_HOSTNAMES: bindings.text(
        "delegateops.business,www.delegateops.business,localhost,127.0.0.1"
      ),
    },
    observability: {
      enabled: true,
    },
  },
});
