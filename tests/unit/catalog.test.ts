import { describe, expect, it } from "vitest";
import { exploreHref, filterTemplates, hasActiveFilters, parseExploreFilters } from "@/lib/catalog";
import { templates } from "@/lib/templates";

describe("parseExploreFilters", () => {
  it("accepts valid filters", () => {
    expect(parseExploreFilters({ category: "royal", tier: "premium", price: "free", q: " palace " })).toEqual({
      category: "royal",
      tier: "premium",
      price: "free",
      q: "palace",
    });
  });

  it("drops invalid or malicious values instead of throwing", () => {
    const f = parseExploreFilters({ category: "<script>", tier: "gold", price: "cheap", q: "x".repeat(500) });
    expect(f).toEqual({ category: undefined, tier: undefined, price: undefined, q: undefined });
  });

  it("uses the first value of repeated params", () => {
    expect(parseExploreFilters({ category: ["floral", "royal"] }).category).toBe("floral");
  });
});

describe("filterTemplates", () => {
  it("returns everything with no filters", () => {
    expect(filterTemplates({})).toHaveLength(templates.length);
  });

  it("filters by category", () => {
    const r = filterTemplates({ category: "royal" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((t) => t.category === "royal")).toBe(true);
  });

  it("filters free designs by tier and by price band consistently", () => {
    const byTier = filterTemplates({ tier: "free" }).map((t) => t.slug);
    const byPrice = filterTemplates({ price: "free" }).map((t) => t.slug);
    expect(byTier).toEqual(byPrice);
    expect(byTier.length).toBeGreaterThan(0);
  });

  it("filters premium price bands by paise", () => {
    expect(filterTemplates({ price: "under-1000" }).every((t) => t.pricePaise > 0 && t.pricePaise < 100_000)).toBe(true);
    expect(filterTemplates({ price: "1000-plus" }).every((t) => t.pricePaise >= 100_000)).toBe(true);
  });

  it("searches name, description and style tags case-insensitively", () => {
    expect(filterTemplates({ q: "BEACH" }).map((t) => t.slug)).toContain("seaside-vows");
    expect(filterTemplates({ q: "no-such-design-xyz" })).toHaveLength(0);
  });
});

describe("exploreHref", () => {
  it("keeps other filters and removes cleared ones", () => {
    expect(exploreHref({ category: "royal", tier: "free" }, { tier: undefined })).toBe("/explore?category=royal");
    expect(exploreHref({}, {})).toBe("/explore");
  });

  it("reports active filters", () => {
    expect(hasActiveFilters({})).toBe(false);
    expect(hasActiveFilters({ q: "rose" })).toBe(true);
  });
});

describe("tradition filter", () => {
  it("shows only designs made for that tradition", () => {
    const sikh = filterTemplates(parseExploreFilters({ tradition: "sikh" }));
    expect(sikh.map((t) => t.slug)).toEqual(["phulkari-anand"]);
    expect(filterTemplates({ tradition: "muslim" }).every((t) => t.tradition === "muslim")).toBe(true);
  });

  it("ignores unknown traditions and counts as an active filter", () => {
    expect(parseExploreFilters({ tradition: "martian" }).tradition).toBeUndefined();
    expect(hasActiveFilters({ tradition: "christian" })).toBe(true);
    expect(exploreHref({}, { tradition: "south-indian" })).toBe("/explore?tradition=south-indian");
  });

  it("finds designs by searching the tradition name", () => {
    expect(filterTemplates({ q: "christian" }).map((t) => t.slug)).toContain("chapel-vows");
  });
});

describe("tradition collection", () => {
  it("every design has a tradition and unique slug", () => {
    expect(new Set(templates.map((t) => t.slug)).size).toBe(templates.length);
    for (const t of templates) expect(t.tradition).toBeTruthy();
  });
});
