import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { getLegalDoc, legalDocs } from "@/lib/legal";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const doc = getLegalDoc((await params).doc);
  return doc ? { title: doc.title, description: doc.summary } : { title: "Not found" };
}

export default function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-[60vh] max-w-content animate-pulse px-5 pt-14" aria-busy="true" />}>
      <LegalDocument params={params} />
    </Suspense>
  );
}

async function LegalDocument({ params }: Pick<PageProps<"/legal/[doc]">, "params">) {
  const doc = getLegalDoc((await params).doc);
  if (!doc) notFound();

  return (
    <div className="mx-auto grid max-w-content gap-12 px-5 pb-24 pt-14 md:grid-cols-[220px_1fr]">
      <nav aria-label="Legal documents" className="md:sticky md:top-24 md:self-start">
        <ul className="flex gap-2 md:flex-col">
          {legalDocs.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/legal/${d.slug}`}
                aria-current={d.slug === doc.slug ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm",
                  d.slug === doc.slug ? "bg-blush/60 font-medium" : "text-muted-foreground hover:text-charcoal",
                )}
              >
                {d.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article className="max-w-2xl">
        <h1 className="font-display text-5xl font-medium">{doc.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{doc.summary}</p>
        <p className="mt-6 flex gap-2 rounded-lg border border-[#e9d4a7] bg-[#fbf3e1] p-4 text-sm text-[#7a5a1c]" role="note">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          Draft for review. This document will be finalised with professional legal advice before Hitsim Studio accepts
          payments.
        </p>
        {doc.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-display text-2xl font-semibold">{s.heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
