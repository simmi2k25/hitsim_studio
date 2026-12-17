import type { Metadata } from "next";
import Link from "next/link";
import { FaqList, PageHeader } from "@/components/site/page-header";
import { faqGroups } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about creating, sharing and paying for your Hitsim Studio wedding invitation.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="Help" title="Frequently asked questions">
        Everything you need to know about creating and sharing your invitation.
      </PageHeader>
      <div className="mx-auto max-w-3xl space-y-14 px-5 pb-24">
        {faqGroups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-5 font-display text-3xl font-medium">{g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}
        <p className="text-center text-muted-foreground">
          Still have a question?{" "}
          <Link href="/contact" className="font-medium text-rose-dark hover:underline">
            Contact us
          </Link>
        </p>
      </div>
    </>
  );
}
