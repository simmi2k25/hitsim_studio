import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Search, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TemplateCard } from "@/components/site/template-card";
import {
  PRICE_BANDS,
  exploreHref,
  filterTemplates,
  hasActiveFilters,
  parseExploreFilters,
} from "@/lib/catalog";
import { CATEGORIES, TRADITIONS } from "@/lib/templates";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Explore wedding invitation designs",
  description:
    "Browse royal, traditional Indian, floral, minimal, modern luxury, illustrated and destination wedding invitation designs. Preview on phone and desktop — free.",
};

export default function ExplorePage({ searchParams }: PageProps<"/explore">) {
  return (
    <div className="mx-auto max-w-content px-5 pb-24 pt-12 md:pt-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">Explore</p>
        <h1 className="mt-3 font-display text-5xl font-medium md:text-6xl">Find your invitation</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Every design is free to preview and personalise. You only pay when you&apos;re ready to publish.
        </p>
      </header>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: { searchParams: PageProps<"/explore">["searchParams"] }) {
  const filters = parseExploreFilters(await searchParams);
  const results = filterTemplates(filters);

  return (
    <>
      <div className="mt-10 space-y-5 border-y border-line py-6">
        <form action="/explore" method="get" role="search" className="relative max-w-md">
          {filters.category && <input type="hidden" name="category" value={filters.category} />}
          {filters.tradition && <input type="hidden" name="tradition" value={filters.tradition} />}
          {filters.tier && <input type="hidden" name="tier" value={filters.tier} />}
          {filters.price && <input type="hidden" name="price" value={filters.price} />}
          <label htmlFor="explore-q" className="sr-only">
            Search designs
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="explore-q"
            name="q"
            type="search"
            defaultValue={filters.q ?? ""}
            placeholder="Search: palace, floral, beach…"
            maxLength={60}
            className="h-11 w-full rounded-[var(--radius-control)] border border-input bg-surface pl-10 pr-24 text-sm placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-md bg-charcoal px-3 text-xs font-medium text-white"
          >
            Search
          </button>
        </form>

        <FilterRow label="Tradition">
          <Chip href={exploreHref(filters, { tradition: undefined })} active={!filters.tradition}>
            All traditions
          </Chip>
          {TRADITIONS.map((t) => (
            <Chip key={t.id} href={exploreHref(filters, { tradition: t.id })} active={filters.tradition === t.id}>
              {t.label}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="Style">
          <Chip href={exploreHref(filters, { category: undefined })} active={!filters.category}>
            All styles
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} href={exploreHref(filters, { category: c.id })} active={filters.category === c.id}>
              {c.label}
            </Chip>
          ))}
        </FilterRow>

        <div className="flex flex-wrap gap-x-10 gap-y-5">
          <FilterRow label="Type">
            <Chip href={exploreHref(filters, { tier: undefined })} active={!filters.tier}>
              All
            </Chip>
            <Chip href={exploreHref(filters, { tier: "free" })} active={filters.tier === "free"}>
              Free
            </Chip>
            <Chip href={exploreHref(filters, { tier: "premium" })} active={filters.tier === "premium"}>
              Premium
            </Chip>
          </FilterRow>
          <FilterRow label="Price">
            <Chip href={exploreHref(filters, { price: undefined })} active={!filters.price}>
              Any price
            </Chip>
            {PRICE_BANDS.map((b) => (
              <Chip key={b.id} href={exploreHref(filters, { price: b.id })} active={filters.price === b.id}>
                {b.label}
              </Chip>
            ))}
          </FilterRow>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "design" : "designs"}
          {filters.q ? ` matching “${filters.q}”` : ""}
        </p>
        {hasActiveFilters(filters) && (
          <Link href="/explore" className="text-sm font-medium text-rose-dark hover:underline">
            Clear all filters
          </Link>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((t) => (
            <TemplateCard key={t.slug} template={t} />
          ))}
        </div>
      )}
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="mr-1 w-14 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active ? "border-charcoal bg-charcoal text-white" : "border-line bg-surface hover:border-rose hover:bg-blush/40",
      )}
    >
      {children}
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="mt-10 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line bg-surface px-6 py-16 text-center">
      <SearchX className="size-8 text-rose-dark" aria-hidden />
      <h2 className="mt-4 font-display text-2xl font-semibold">No designs match those filters</h2>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        Try a different tradition, style or price, or clear the filters to see every design.
      </p>
      <Link href="/explore" className={buttonVariants({ className: "mt-6" })}>
        Show all designs
      </Link>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-10" aria-busy="true" aria-label="Loading designs">
      <div className="h-32 animate-pulse rounded-xl bg-cream" />
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="aspect-[9/16] animate-pulse rounded-[var(--radius-card)] bg-cream" />
        ))}
      </div>
    </div>
  );
}

