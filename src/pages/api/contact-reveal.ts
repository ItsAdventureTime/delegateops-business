import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { TURNSTILE_ACTION, verifyTurnstileReveal } from "../../lib/turnstile";

export const prerender = false;

interface WorkerBindings {
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_EMAIL?: string;
  TURNSTILE_HOSTNAMES?: string;
}

function readBindings(): WorkerBindings {
  const runtimeEnv = (env ?? {}) as Record<string, unknown>;
  const readString = (key: string): string | undefined => {
    const val = runtimeEnv[key];
    return typeof val === "string" ? val : undefined;
  };
  return {
    TURNSTILE_SITE_KEY: readString("TURNSTILE_SITE_KEY"),
    TURNSTILE_SECRET_KEY: readString("TURNSTILE_SECRET_KEY"),
    CONTACT_EMAIL: readString("CONTACT_EMAIL"),
    TURNSTILE_HOSTNAMES:
      readString("TURNSTILE_HOSTNAMES") ??
      "delegateops.business,www.delegateops.business,localhost,127.0.0.1",
  };
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, private",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const GET: APIRoute = async () => {
  const bindings = readBindings();
  const siteKey = bindings.TURNSTILE_SITE_KEY?.trim() ?? "";
  const configured = Boolean(
    siteKey &&
      bindings.TURNSTILE_SECRET_KEY?.trim() &&
      bindings.CONTACT_EMAIL?.trim()
  );

  return jsonResponse({
    configured,
    siteKey: configured ? siteKey : "",
    action: TURNSTILE_ACTION,
  });
};

export const POST: APIRoute = async ({ request, url }) => {
  const fetchSite = request.headers.get("Sec-Fetch-Site");
  if (fetchSite === "cross-site") {
    return jsonResponse(
      {
        ok: false,
        code: "cross_site_blocked",
        message: "Cross-site contact reveal requests are not permitted.",
      },
      403
    );
  }

  let token: unknown;
  const contentType = request.headers.get("Content-Type") ?? "";

  try {
    if (contentType.includes("application/json")) {
      const parsed = (await request.json()) as { token?: unknown };
      token = parsed?.token;
    } else if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const form = await request.formData();
      token = form.get("cf-turnstile-response") ?? form.get("token");
    } else {
      return jsonResponse(
        {
          ok: false,
          code: "unsupported_media_type",
          message: "Submit verification payload as JSON or form data.",
        },
        415
      );
    }
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "malformed_body",
        message: "Could not read verification request payload.",
      },
      400
    );
  }

  const bindings = readBindings();
  const result = await verifyTurnstileReveal({
    token,
    secretKey: bindings.TURNSTILE_SECRET_KEY,
    contactEmail: bindings.CONTACT_EMAIL,
    allowedHostnamesRaw: bindings.TURNSTILE_HOSTNAMES,
    remoteIp: request.headers.get("CF-Connecting-IP") ?? undefined,
    requestHostname: url.hostname,
  });

  if (!result.ok) {
    return jsonResponse(
      {
        ok: false,
        code: result.code,
        message: result.message,
      },
      result.status
    );
  }

  return jsonResponse({
    ok: true,
    email: result.email,
  });
};
