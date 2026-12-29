import { describe, expect, it, vi } from "vitest";
import {
  CLOUDFLARE_DUMMY_SECRET_KEY,
  TURNSTILE_ACTION,
  parseAllowedHostnames,
  verifyTurnstileReveal,
} from "../src/lib/turnstile";

describe("parseAllowedHostnames", () => {
  it("normalizes comma-separated hostnames cleanly", () => {
    const set = parseAllowedHostnames(
      " DelegateOps.business , www.delegateops.business, , localhost "
    );
    expect([...set]).toEqual([
      "delegateops.business",
      "www.delegateops.business",
      "localhost",
    ]);
  });
});

describe("verifyTurnstileReveal", () => {
  const baseOptions = {
    token: "valid-turnstile-token",
    secretKey: "prod-secret-key",
    contactEmail: "contact-verified@example.test",
    allowedHostnamesRaw: "delegateops.business,localhost",
    remoteIp: "203.0.113.10",
    requestHostname: "delegateops.business",
  };

  it("returns 503 when secretKey or contactEmail is missing", async () => {
    const res = await verifyTurnstileReveal({
      ...baseOptions,
      secretKey: "",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(503);
      expect(res.code).toBe("unconfigured");
    }
  });

  it("rejects empty or oversized tokens before calling siteverify", async () => {
    const spy = vi.fn();
    const emptyRes = await verifyTurnstileReveal({
      ...baseOptions,
      token: "   ",
      fetchImpl: spy as unknown as typeof fetch,
    });
    expect(emptyRes.ok).toBe(false);
    expect(spy).not.toHaveBeenCalled();

    const hugeRes = await verifyTurnstileReveal({
      ...baseOptions,
      token: "x".repeat(2049),
      fetchImpl: spy as unknown as typeof fetch,
    });
    expect(hugeRes.ok).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it("rejects failed siteverify responses", async () => {
    const mockFetch = vi.fn(async () =>
      new Response(JSON.stringify({ success: false }), { status: 200 })
    ) as unknown as typeof fetch;

    const res = await verifyTurnstileReveal({
      ...baseOptions,
      fetchImpl: mockFetch,
    });
    expect(res).toEqual({
      ok: false,
      status: 403,
      code: "verification_failed",
      message:
        "Verification expired or did not pass. Run the Turnstile check once more.",
    });
  });

  it("rejects mismatched action on production keys", async () => {
    const mockFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: "wrong_action",
          hostname: "delegateops.business",
        }),
        { status: 200 }
      )
    ) as unknown as typeof fetch;

    const res = await verifyTurnstileReveal({
      ...baseOptions,
      fetchImpl: mockFetch,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(403);
      expect(res.code).toBe("action_mismatch");
    }
  });

  it("rejects unauthorized hostnames on production keys", async () => {
    const mockFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: TURNSTILE_ACTION,
          hostname: "evil.example.org",
        }),
        { status: 200 }
      )
    ) as unknown as typeof fetch;

    const res = await verifyTurnstileReveal({
      ...baseOptions,
      fetchImpl: mockFetch,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(403);
      expect(res.code).toBe("hostname_mismatch");
    }
  });

  it("reveals email only when success, action, and hostname all match", async () => {
    let capturedBody = "";
    const mockFetch = vi.fn(async (_url, init) => {
      capturedBody = String(init?.body ?? "");
      return new Response(
        JSON.stringify({
          success: true,
          action: TURNSTILE_ACTION,
          hostname: "delegateops.business",
        }),
        { status: 200 }
      );
    }) as unknown as typeof fetch;

    const res = await verifyTurnstileReveal({
      ...baseOptions,
      fetchImpl: mockFetch,
    });

    expect(res).toEqual({
      ok: true,
      email: "contact-verified@example.test",
    });
    expect(capturedBody).toContain("secret=prod-secret-key");
    expect(capturedBody).toContain("response=valid-turnstile-token");
    expect(capturedBody).toContain("remoteip=203.0.113.10");
  });

  it("permits Cloudflare dummy test key only on loopback hosts", async () => {
    const mockFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: "",
          hostname: "example.com",
          metadata: { result_with_testing_key: true },
        }),
        { status: 200 }
      )
    ) as unknown as typeof fetch;

    const localRes = await verifyTurnstileReveal({
      ...baseOptions,
      secretKey: CLOUDFLARE_DUMMY_SECRET_KEY,
      requestHostname: "localhost",
      fetchImpl: mockFetch,
    });
    expect(localRes.ok).toBe(true);

    const remoteRes = await verifyTurnstileReveal({
      ...baseOptions,
      secretKey: CLOUDFLARE_DUMMY_SECRET_KEY,
      requestHostname: "delegateops.business",
      fetchImpl: mockFetch,
    });
    expect(remoteRes.ok).toBe(false);
  });
});
