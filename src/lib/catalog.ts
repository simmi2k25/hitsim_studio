import { z } from "zod";
import { CATEGORIES, TRADITIONS, templates, type TemplateDefinition } from "./templates";

/**
 * Explore filters. Parsed from untrusted URL search params with Zod;
 * anything invalid falls back to "no filter" instead of erroring.
 */
const categoryIds = CATEGORIES.map((c) => c.id) as [string, ...string[]];
const traditionIds = TRADITIONS.map((t) => t.id) as [string, ...string[]];

export const PRICE_BANDS = [
  { id: "free", label: "Free", min: 0, max: 0 },
  { id: "under-1000", label: "Under ₹1,000", min: 1, max: 99_999 },
  { id: "1000-plus", label: "₹1,000 and above", min: 100_000, max: Number.MAX_SAFE_INTEGER },
] as const;
const priceIds = PRICE_BANDS.map((p) => p.id) as [string, ...string[]];

const first = (v: unknown) => (Array.isArray(v) ? v[0] : v);

export const exploreFiltersSchema = z.object({
  q: z.preprocess(first, z.string().trim().max(60).optional()).catch(undefined),
  category: z.preprocess(first, z.enum(categoryIds).optional()).catch(undefined),
  tradition: z.preprocess(first, z.enum(traditionIds).optional()).catch(undefined),
  tier: z.preprocess(first, z.enum(["free", "premium"]).optional()).catch(undefined),
  price: z.preprocess(first, z.enum(priceIds).optional()).catch(undefined),
});

export type ExploreFilters = z.infer<typeof exploreFiltersSchema>;

export function parseExploreFilters(params: Record<string, string | string[] | undefined>): ExploreFilters {
  return exploreFiltersSchema.parse(params);
}

export function filterTemplates(filters: ExploreFilters, source: TemplateDefinition[] = templates) {
  const q = filters.q?.toLowerCase();
  const band = PRICE_BANDS.find((b) => b.id === filters.price);
  return source.filter((t) => {
    if (filters.category && t.category !== filters.category) return false;
    if (filters.tradition && t.tradition !== filters.tradition) return false;
    if (filters.tier && t.tier !== filters.tier) return false;
    if (band && (t.pricePaise < band.min || t.pricePaise > band.max)) return false;
    if (q) {
      const tradition = TRADITIONS.find((x) => x.id === t.tradition)?.label ?? "";
      const haystack = [t.name, t.descriptor, t.description, t.category, tradition, ...t.styles].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

/** Builds an /explore URL with one filter changed, keeping the others */
export function exploreHref(current: ExploreFilters, patch: Partial<ExploreFilters>) {
  const next = { ...current, ...patch };
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(next)) if (v) sp.set(k, v);
  const s = sp.toString();
  return s ? `/explore?${s}` : "/explore";
}

export function hasActiveFilters(f: ExploreFilters) {
  return Boolean(f.q || f.category || f.tradition || f.tier || f.price);
}
