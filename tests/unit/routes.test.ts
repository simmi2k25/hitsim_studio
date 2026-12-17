import { describe, expect, it } from "vitest";
import { designStartHref, newWeddingPath, safeCallbackUrl } from "@/lib/routes";

describe("designStartHref", () => {
  it("opens the new-invitation flow with the design pre-selected (preview mode)", () => {
    expect(designStartHref("blush-blossom")).toBe(newWeddingPath("blush-blossom"));
    expect(newWeddingPath("blush blossom")).toBe("/dashboard/weddings/new?template=blush%20blossom");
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
