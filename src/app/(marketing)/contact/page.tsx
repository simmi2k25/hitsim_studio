import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with Hitsim Studio for help with your wedding invitation.",
};

export default function ContactPage() {
  const hasContact = Boolean(site.supportEmail || site.supportWhatsApp);
  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to help">
        Questions about a design, your invitation or a payment? Reach out and we&apos;ll reply within one working day.
      </PageHeader>
      <section className="mx-auto max-w-3xl px-5 pb-24">
        {hasContact ? (
          <ul className="grid gap-6 sm:grid-cols-2">
            {site.supportEmail && (
              <li className="rounded-[var(--radius-card)] border border-line bg-surface p-8">
                <Mail className="size-6 text-rose-dark" aria-hidden />
                <h2 className="mt-4 font-display text-2xl font-semibold">Email</h2>
                <p className="mt-1 text-sm text-muted-foreground">Best for detailed questions and order help.</p>
                <a href={`mailto:${site.supportEmail}`} className={buttonVariants({ variant: "outline", className: "mt-6" })}>
                  {site.supportEmail}
                </a>
              </li>
            )}
            {site.supportWhatsApp && (
              <li className="rounded-[var(--radius-card)] border border-line bg-surface p-8">
                <MessageCircle className="size-6 text-rose-dark" aria-hidden />
                <h2 className="mt-4 font-display text-2xl font-semibold">WhatsApp</h2>
                <p className="mt-1 text-sm text-muted-foreground">Quick questions, Monday to Saturday.</p>
                <a
                  href={`https://wa.me/${site.supportWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", className: "mt-6" })}
                >
                  Message us on WhatsApp
                </a>
              </li>
            )}
          </ul>
        ) : (
          <div className="rounded-[var(--radius-card)] border border-dashed border-line bg-surface p-8 text-center">
            <h2 className="font-display text-2xl font-semibold">Contact details coming soon</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Our support email and WhatsApp number will be listed here before launch. In the meantime, our FAQ answers
              the most common questions.
            </p>
            <Link href="/faq" className={buttonVariants({ variant: "outline", className: "mt-6" })}>
              Read the FAQ
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
