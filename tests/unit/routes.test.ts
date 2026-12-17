import { describe, expect, it } from "vitest";
import { designStartHref, newWeddingPath, safeCallbackUrl } from "@/lib/routes";

describe("designStartHref", () => {
  it("sends signed-out visitors to sign-up and back to the chosen design", () => {
    const href = designStartHref("blush-blossom");
    const url = new URL(href, "http://localhost");
    expect(url.pathname).toBe("/register");
    expect(url.searchParams.get("callbackUrl")).toBe(newWeddingPath("blush-blossom"));
  });
});

describe("safeCallbackUrl", () => {
  it("allows same-site relative paths", () => {
    expect(safeCallbackUrl("/dashboard/weddings/new?template=x")).toBe("/dashboard/weddings/new?template=x");
  });

  it.each(["https://evil.example", "//evil.example", "/\\evil.example", "javascript:alert(1)", 42, undefined])(
    "rejects %s (open redirect)",
    (value) => {
      expect(safeCallbackUrl(value)).toBe("/dashboard");
    },
  );
});
