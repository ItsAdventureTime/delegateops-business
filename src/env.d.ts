/// <reference path="../.astro/types.d.ts" />

declare module "cloudflare:workers" {
  export const env: {
    readonly TURNSTILE_SITE_KEY?: string;
    readonly TURNSTILE_SECRET_KEY?: string;
    readonly CONTACT_EMAIL?: string;
    readonly TURNSTILE_HOSTNAMES?: string;
    readonly [key: string]: unknown;
  };
}
