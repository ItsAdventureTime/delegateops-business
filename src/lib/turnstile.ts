export const TURNSTILE_ACTION = "reveal_email";
export const CLOUDFLARE_DUMMY_SECRET_KEY =
  "1x0000000000000000000000000000000AA";
const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export interface SiteverifyPayload {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
  metadata?: {
    result_with_testing_key?: boolean;
  };
}

export type TurnstileVerifyResult =
  | { ok: true; email: string }
  | { ok: false; status: number; code: string; message: string };

export interface VerifyTurnstileOptions {
  token: unknown;
  secretKey?: string;
  contactEmail?: string;
  allowedHostnamesRaw?: string;
  remoteIp?: string;
  requestHostname?: string;
  fetchImpl?: typeof fetch;
}

export function parseAllowedHostnames(raw?: string): Set<string> {
  return new Set(
    (raw ?? "")
      .split(",")
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean)
  );
}

function isLoopbackHost(hostname?: string): boolean {
  const normalized = (hostname ?? "").trim().toLowerCase();
  return normalized === "localhost" || normalized === "127.0.0.1";
}

export async function verifyTurnstileReveal(
  options: VerifyTurnstileOptions
): Promise<TurnstileVerifyResult> {
  const secretKey = options.secretKey?.trim() ?? "";
  const contactEmail = options.contactEmail?.trim() ?? "";

  if (!secretKey || !contactEmail) {
    return {
      ok: false,
      status: 503,
      code: "unconfigured",
      message:
        "Direct email display is temporarily unavailable while verification keys are being configured.",
    };
  }

  if (typeof options.token !== "string") {
    return {
      ok: false,
      status: 400,
      code: "missing_token",
      message:
        "Complete the Cloudflare Turnstile check before revealing the email address.",
    };
  }

  const trimmedToken = options.token.trim();
  if (trimmedToken.length === 0 || trimmedToken.length > 2048) {
    return {
      ok: false,
      status: 400,
      code: "invalid_token",
      message:
        "The verification token is missing or invalid. Reset the check and try again.",
    };
  }

  const allowedHostnames = parseAllowedHostnames(options.allowedHostnamesRaw);
  if (allowedHostnames.size === 0) {
    return {
      ok: false,
      status: 503,
      code: "unconfigured_hostnames",
      message: "Verification hostnames are not configured for this worker.",
    };
  }

  const fetchFn = options.fetchImpl ?? fetch;
  let payload: SiteverifyPayload;

  try {
    const body = new URLSearchParams({
      secret: secretKey,
      response: trimmedToken,
    });
    if (options.remoteIp && options.remoteIp.trim().length > 0) {
      body.set("remoteip", options.remoteIp.trim());
    }

    const response = await fetchFn(SITEVERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      signal: AbortSignal.timeout(10_000),
      body,
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        code: "siteverify_http_error",
        message:
          "Cloudflare Turnstile verification did not respond cleanly. Try again in a moment.",
      };
    }

    payload = (await response.json()) as SiteverifyPayload;
  } catch {
    return {
      ok: false,
      status: 502,
      code: "siteverify_network_error",
      message:
        "Could not reach Cloudflare Turnstile verification. Check your connection and try again.",
    };
  }

  if (payload.success !== true) {
    return {
      ok: false,
      status: 403,
      code: "verification_failed",
      message:
        "Verification expired or did not pass. Run the Turnstile check once more.",
    };
  }

  const usingLocalDummyTestKey =
    secretKey === CLOUDFLARE_DUMMY_SECRET_KEY &&
    isLoopbackHost(options.requestHostname);

  if (!usingLocalDummyTestKey) {
    if (payload.action !== TURNSTILE_ACTION) {
      return {
        ok: false,
        status: 403,
        code: "action_mismatch",
        message:
          "Verification context did not match the contact reveal check. Reload and try again.",
      };
    }

    const verifiedHost = (payload.hostname ?? "").trim().toLowerCase();
    if (!verifiedHost || !allowedHostnames.has(verifiedHost)) {
      return {
        ok: false,
        status: 403,
        code: "hostname_mismatch",
        message:
          "Verification hostname is not authorized to reveal this contact record.",
      };
    }
  }

  return {
    ok: true,
    email: contactEmail,
  };
}
