import { describe, expect, it } from "vitest";
import { packages } from "@/lib/packages";
import { CATEGORIES, formatPrice, getTemplate, sampleFor, templates } from "@/lib/templates";

describe("template catalogue", () => {
  it("has unique slugs", () => {
    const slugs = templates.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("covers every launch category with at least one design", () => {
    for (const c of CATEGORIES) {
      expect(templates.some((t) => t.category === c.id), c.label).toBe(true);
    }
  });

  it("stores prices as non-negative integer paise and free means zero", () => {
    for (const t of templates) {
      expect(Number.isInteger(t.pricePaise)).toBe(true);
      expect(t.pricePaise >= 0).toBe(true);
      expect(t.tier === "free").toBe(t.pricePaise === 0);
    }
  });

  it("places text inside the card and always includes a cover", () => {
    for (const t of templates) {
      expect(t.textArea.top).toBeGreaterThanOrEqual(0);
      expect(t.textArea.bottom).toBeLessThanOrEqual(100);
      expect(t.textArea.top).toBeLessThan(t.textArea.bottom);
      expect(t.textArea.inset).toBeLessThan(50);
      expect(t.sections[0]).toBe("COVER");
    }
  });

  it("returns sample content with names and events for every template", () => {
    for (const t of templates) {
      const c = sampleFor(t);
      expect(c.partnerOne && c.partnerTwo).toBeTruthy();
      expect(c.events.length).toBeGreaterThan(0);
    }
  });

  it("finds templates by slug", () => {
    expect(getTemplate("jharokha-sunset")?.name).toBe("Jharokha Sunset");
    expect(getTemplate("missing")).toBeUndefined();
  });
});

describe("formatPrice", () => {
  it("formats paise as Indian rupees", () => {
    expect(formatPrice(0)).toBe("Free");
    expect(formatPrice(49_900)).toBe("₹499");
    expect(formatPrice(349_900)).toBe("₹3,499");
  });
});

describe("packages", () => {
  it("are priced in integer paise, ascending", () => {
    const prices = packages.map((p) => p.pricePaise);
    expect(prices.every(Number.isInteger)).toBe(true);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });
});
