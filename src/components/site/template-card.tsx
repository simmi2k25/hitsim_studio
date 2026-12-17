import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { categoryLabel, formatPrice, sampleFor, type TemplateDefinition } from "@/lib/templates";

export function TemplateCard({ template }: { template: TemplateDefinition }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-[var(--radius-card)] bg-cream p-3 transition-shadow duration-300 group-hover:shadow-[0_30px_60px_-30px_rgb(52_49_47/0.45)]">
        <div className="overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.02]">
          <InvitationCard template={template} content={sampleFor(template)} />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {categoryLabel(template.category)}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
            <Link href={`/templates/${template.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {template.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{template.descriptor}</p>
        </div>
        <span
          className={
            template.tier === "free"
              ? "shrink-0 rounded-full bg-sage/30 px-3 py-1 text-xs font-medium text-[#45533f]"
              : "shrink-0 rounded-full bg-blush px-3 py-1 text-xs font-medium text-rose-dark"
          }
        >
          {formatPrice(template.pricePaise)}
        </span>
      </div>
      <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rose-dark group-focus-within:underline group-hover:underline">
        View design <ArrowRight className="size-4" aria-hidden />
      </p>
    </article>
  );
}
