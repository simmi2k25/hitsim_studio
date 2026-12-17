import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Info } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { designStartHref } from "@/lib/routes";
import { BrowserFrame, PhoneFrame } from "@/components/site/device-frames";
import { PreviewSwitcher } from "@/components/site/preview-switcher";
import { TemplateCard } from "@/components/site/template-card";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { WeddingSite } from "@/features/invitation-renderer/wedding-site";
import {
  SECTION_LABELS,
  categoryLabel,
  formatPrice,
  getTemplate,
  sampleFor,
  templates,
} from "@/lib/templates";

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/templates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return { title: "Design not found" };
  return {
    title: `${t.name} — ${categoryLabel(t.category)} wedding invitation`,
    description: t.description,
  };
}

export default function TemplateDetailPage({ params }: PageProps<"/templates/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <TemplateDetail params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto mt-16 grid max-w-content gap-12 px-5 lg:grid-cols-[1.35fr_1fr]" aria-busy="true" aria-label="Loading design">
      <div className="h-[720px] animate-pulse rounded-[28px] bg-cream" />
      <div className="space-y-4">
        <div className="h-12 w-2/3 animate-pulse rounded-lg bg-cream" />
        <div className="h-24 animate-pulse rounded-lg bg-cream" />
        <div className="h-12 animate-pulse rounded-lg bg-cream" />
      </div>
    </div>
  );
}

async function TemplateDetail({ params }: Pick<PageProps<"/templates/[slug]">, "params">) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  const content = sampleFor(template);
  const related = templates.filter((t) => t.slug !== template.slug && t.category !== template.category).slice(0, 3);

  return (
    <div className="pb-24">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-5 pt-8">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link href="/explore" className="hover:text-rose-dark">
              Explore
            </Link>
          </li>
          <ChevronRight className="size-4" aria-hidden />
          <li>
            <Link href={`/explore?category=${template.category}`} className="hover:text-rose-dark">
              {categoryLabel(template.category)}
            </Link>
          </li>
          <ChevronRight className="size-4" aria-hidden />
          <li aria-current="page" className="text-charcoal">
            {template.name}
          </li>
        </ol>
      </nav>

      <div className="mx-auto mt-8 grid max-w-content gap-12 px-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Previews */}
        <section aria-label={`${template.name} previews`} className="min-w-0 rounded-[28px] bg-cream/70 p-4 py-8 sm:p-8">
          <PreviewSwitcher
            card={
              <div className="mx-auto max-w-[340px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgb(52_49_47/0.6)]">
                <InvitationCard template={template} content={content} />
              </div>
            }
            mobile={
              <PhoneFrame scroll label={`${template.name} mobile website preview`}>
                <WeddingSite template={template} content={content} idPrefix="m" />
              </PhoneFrame>
            }
            desktop={
              <BrowserFrame
                url={`hitsim.studio/wedding/${slugPart(content.partnerOne)}-weds-${slugPart(content.partnerTwo)}`}
                label={`${template.name} desktop website preview`}
              >
                <WeddingSite template={template} content={content} idPrefix="d" />
              </BrowserFrame>
            }
          />
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <Info className="size-3.5" aria-hidden />
            Sample names and details. You&apos;ll replace them with your own.
          </p>
        </section>

        {/* Details */}
        <section className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">
            {categoryLabel(template.category)}
          </p>
          <h1 className="mt-3 font-display text-5xl font-medium leading-tight">{template.name}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{template.description}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl font-semibold">{formatPrice(template.pricePaise)}</span>
            <span
              className={
                template.tier === "free"
                  ? "rounded-full bg-sage/30 px-3 py-1 text-xs font-medium text-[#45533f]"
                  : "rounded-full bg-blush px-3 py-1 text-xs font-medium text-rose-dark"
              }
            >
              {template.tier === "free" ? "Free design" : "Premium design"}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {template.tier === "free"
              ? "Included with every package."
              : "One-time design price, added to your package when you publish."}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={designStartHref(template.slug)} className={buttonVariants({ size: "lg", className: "flex-1" })}>
              Use this design
            </Link>
            <Link href="/pricing" className={buttonVariants({ size: "lg", variant: "outline" })}>
              See packages
            </Link>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Free to personalise and preview. You only pay when you publish.
          </p>

          <div className="mt-10 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-semibold">Included sections</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {template.sections.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-rose-dark" aria-hidden />
                  {SECTION_LABELS[s]}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl font-semibold">Style</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {template.styles.map((s) => (
                <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="mx-auto mt-24 max-w-content px-5">
        <h2 className="font-display text-4xl font-medium">You may also love</h2>
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((t) => (
            <TemplateCard key={t.slug} template={t} />
          ))}
        </div>
      </section>
    </div>
  );
}

function slugPart(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}
