import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FaqList, PageHeader } from "@/components/site/page-header";
import { faqGroups } from "@/lib/faq";
import { packages } from "@/lib/packages";
import { formatPrice } from "@/lib/templates";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Design your wedding invitation for free. One-time packages from ₹499 when you're ready to publish — no subscriptions.",
};

const rows: { label: string; key: keyof (typeof packages)[number]["limits"] }[] = [
  { label: "Guests", key: "guests" },
  { label: "Photos", key: "photos" },
  { label: "Videos", key: "videos" },
  { label: "Templates", key: "templates" },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title="Simple, one-time pricing">
        Design and preview for free. Pick a package only when you&apos;re ready to share your invitation.
      </PageHeader>

      <section className="mx-auto max-w-content px-5 pb-20">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <li
              key={p.code}
              className={cn(
                "relative flex flex-col rounded-[var(--radius-card)] border bg-surface p-7",
                p.highlighted ? "border-rose-dark shadow-[0_30px_60px_-35px_rgb(158_102_100/0.6)]" : "border-line",
              )}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-7 rounded-full bg-rose-dark px-3 py-1 text-xs font-medium text-white">
                  Most chosen
                </span>
              )}
              <h2 className="font-display text-3xl font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <p className="mt-6">
                <span className="font-display text-5xl font-semibold">{formatPrice(p.pricePaise)}</span>
                <span className="ml-1 text-sm text-muted-foreground">one-time</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-rose-dark" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/explore"
                className={buttonVariants({ variant: p.highlighted ? "default" : "outline", className: "mt-8 w-full" })}
              >
                Choose a design
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Prices in Indian Rupees. Applicable taxes and the hosting period are shown before payment. Premium designs carry
          a one-time design price.
        </p>
      </section>

      <section className="mx-auto max-w-content px-5 pb-20">
        <h2 className="font-display text-4xl font-medium">Compare packages</h2>
        <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Package limits compared</caption>
            <thead className="bg-cream/60">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">
                  Feature
                </th>
                {packages.map((p) => (
                  <th key={p.code} scope="col" className="px-6 py-4 font-medium">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.key}>
                  <th scope="row" className="px-6 py-4 font-normal text-muted-foreground">
                    {r.label}
                  </th>
                  {packages.map((p) => (
                    <td key={p.code} className="px-6 py-4">
                      {p.limits[r.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-24">
        <h2 className="mb-6 font-display text-4xl font-medium">Payment questions</h2>
        <FaqList items={faqGroups.find((g) => g.title === "Payments & publishing")?.items ?? []} />
      </section>
    </>
  );
}
