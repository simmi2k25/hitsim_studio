import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";

export const metadata: Metadata = {
  title: "About",
  description: "Hitsim Studio creates elegant digital wedding invitations and websites for Indian weddings.",
};

const values = [
  { title: "Design first", body: "A small collection of excellent designs, each made with care — never a catalogue of look-alikes." },
  { title: "Made for Indian weddings", body: "Many functions, two families, blessings and traditions — built in from the start." },
  { title: "Simple to use", body: "A guided editor anyone in the family can use, on a phone or a laptop." },
  { title: "Private and secure", body: "Your guests' details stay with you, and payments are handled by a trusted provider." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={<>Invitations with a sense of occasion</>}>
        Hitsim Studio was created for couples and families who want an invitation as memorable as the wedding itself.
      </PageHeader>
      <article className="mx-auto max-w-2xl px-5 pb-16 text-lg leading-relaxed text-muted-foreground">
        <p>
          An Indian wedding is not one day — it&apos;s haldi mornings, mehendi afternoons, sangeet nights, the pheras and
          the reception. Printed cards struggle to hold all of that, and generic website builders were never made for it.
        </p>
        <p className="mt-6">
          We design invitations that feel considered and personal, and pair them with the practical things families
          need: every event in one place, directions to each venue, and RSVPs that tell you exactly who is coming to
          what.
        </p>
      </article>
      <section className="bg-cream/70 py-20">
        <ul className="mx-auto grid max-w-content gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="rounded-[var(--radius-card)] bg-surface p-7">
              <h2 className="font-display text-2xl font-semibold">{v.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="py-20 text-center">
        <Link href="/explore" className={buttonVariants({ size: "lg" })}>
          See our designs
        </Link>
      </section>
    </>
  );
}
