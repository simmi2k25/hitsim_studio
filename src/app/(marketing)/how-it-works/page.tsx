import type { Metadata } from "next";
import Link from "next/link";
import { Check, Eye, GripVertical, Smartphone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { PhoneFrame } from "@/components/site/device-frames";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { getTemplate, sampleFor } from "@/lib/templates";

export const metadata: Metadata = {
  title: "How it works",
  description: "Choose a design, personalise every section and share one link with RSVP for every function.",
};

const steps = [
  {
    title: "Choose a design you love",
    body: "Browse designs by style — royal, traditional, floral, minimal, modern luxury, illustrated or destination. Preview each as an invitation card, a mobile website and a desktop website before you decide.",
    points: ["No account needed to browse", "Free and premium designs", "Real phone and desktop previews"],
  },
  {
    title: "Personalise every section",
    body: "Our guided editor walks you through each part of your invitation. No design skills needed — just fill in the details and watch the preview update.",
    points: [
      "Couple and both families",
      "Every function with its own venue and time",
      "Photos, video and your story",
      "Saves automatically as you type",
    ],
  },
  {
    title: "Publish and share",
    body: "When it's perfect, choose a package and publish. You get one elegant link to share on WhatsApp, email or as a QR code.",
    points: ["Your own link, e.g. /wedding/ras-malai-weds-dino", "Update anytime — the link stays the same", "Unpublish whenever you like"],
  },
  {
    title: "Collect RSVPs",
    body: "Guests reply for each function without signing up. See who's coming at a glance and export your guest list when you need it.",
    points: ["RSVP per event", "Attending, declined and pending totals", "CSV import and export"],
  },
];

const editorSections = ["Cover", "Couple", "Families", "Our Story", "Events", "Venue", "Gallery", "RSVP"];

export default function HowItWorksPage() {
  const t = getTemplate("marigold-mandap")!;
  return (
    <>
      <PageHeader eyebrow="How it works" title="Four steps to a beautiful invitation">
        Designed so anyone in the family can create it — in an evening, not a week.
      </PageHeader>

      <section className="mx-auto max-w-4xl px-5 pb-20">
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-6 rounded-[var(--radius-card)] border border-line bg-surface p-8 md:grid-cols-[80px_1fr]">
              <span className="font-display text-6xl leading-none text-rose" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-3xl font-semibold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-rose-dark" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Editor illustration (static picture of the editor layout, not interactive) */}
      <section className="bg-cream/70 py-20">
        <div className="mx-auto max-w-content px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-medium md:text-5xl">A guided editor, not a blank canvas</h2>
            <p className="mt-4 text-muted-foreground">
              Edit structured sections on one side and see your invitation update live on the other.
            </p>
          </div>
          <figure className="mt-12">
            <div
              className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(52_49_47/0.5)] md:grid-cols-[220px_1fr]"
              aria-hidden="true"
            >
              <div className="hidden border-r border-line bg-ivory p-4 md:block">
                <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Sections</p>
                <ul className="space-y-1">
                  {editorSections.map((s, i) => (
                    <li
                      key={s}
                      className={
                        i === 4
                          ? "flex items-center gap-2 rounded-lg bg-blush/60 px-2.5 py-2 text-sm font-medium"
                          : "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted-foreground"
                      }
                    >
                      <GripVertical className="size-3.5 opacity-50" />
                      {s}
                      <Eye className="ml-auto size-3.5 opacity-50" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-6 bg-[linear-gradient(180deg,#fff,var(--hs-ivory))] p-6 sm:grid-cols-[1fr_220px]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-2xl font-semibold">Events</p>
                    <span className="rounded-full bg-sage/30 px-2.5 py-1 text-xs text-[#45533f]">Saved</span>
                  </div>
                  {sampleFor(t).events.map((e) => (
                    <div key={e.name} className="rounded-xl border border-line bg-surface p-3">
                      <p className="text-sm font-medium">{e.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.date} · {e.time} · {e.venue}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mx-auto w-full max-w-[220px]">
                  <div className="mb-2 flex justify-center gap-1 text-muted-foreground">
                    <Smartphone className="size-4" />
                  </div>
                  <PhoneFrame className="border-[6px]">
                    <InvitationCard template={t} content={sampleFor(t)} />
                  </PhoneFrame>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 text-center text-sm text-muted-foreground">
              Illustration of the Hitsim Studio editor.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-20 text-center">
        <h2 className="font-display text-4xl font-medium">Ready to begin?</h2>
        <Link href="/explore" className={buttonVariants({ size: "lg", className: "mt-6" })}>
          Explore designs
        </Link>
      </section>
    </>
  );
}
