import Link from "next/link";
import {
  CalendarHeart,
  ClipboardCheck,
  Images,
  Lock,
  Palette,
  Send,
  Share2,
  Smartphone,
  Users,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PhoneFrame } from "@/components/site/device-frames";
import { TemplateCard } from "@/components/site/template-card";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { CATEGORIES, getTemplate, sampleFor, templates } from "@/lib/templates";
import { formatPrice } from "@/lib/templates";
import { packages } from "@/lib/packages";

const steps = [
  {
    n: "01",
    title: "Choose a design",
    body: "Browse designs made for Indian weddings — royal, traditional, floral, modern and destination. Preview every one on phone and desktop, no account needed.",
    Icon: Palette,
  },
  {
    n: "02",
    title: "Personalise it",
    body: "Add your names, families, every function from haldi to reception, venues, photos and your story. Your changes save as you type.",
    Icon: ClipboardCheck,
  },
  {
    n: "03",
    title: "Share with guests",
    body: "Publish one elegant link. Share it on WhatsApp, email or as a QR code, and watch RSVPs arrive for each event.",
    Icon: Send,
  },
];

const benefits = [
  { title: "Made for mobile", body: "Designed phone-first, because that's where your guests open it.", Icon: Smartphone },
  { title: "RSVP for every function", body: "Guests reply per event, so you know who's coming to the sangeet and who's coming to the pheras.", Icon: CalendarHeart },
  { title: "Families, honoured", body: "Introduce both families with the respect the occasion deserves.", Icon: Users },
  { title: "Photos & video", body: "A gallery and your pre-wedding film, beautifully presented.", Icon: Images },
  { title: "One link to share", body: "Copy, WhatsApp or QR — every update reaches guests instantly.", Icon: Share2 },
  { title: "Private by design", body: "Guest details stay with you. Drafts are never public.", Icon: Lock },
];

export default function HomePage() {
  const hero = getTemplate("jharokha-sunset")!;
  const heroBack = getTemplate("blush-blossom")!;
  const featured = templates.filter((t) => t.featured).slice(0, 6);
  const fromPrice = Math.min(...packages.map((p) => p.pricePaise));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,var(--hs-blush),transparent_55%),radial-gradient(ellipse_at_bottom_left,var(--hs-cream),transparent_60%)]">
        <div className="mx-auto grid max-w-content items-center gap-14 px-5 pb-20 pt-14 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-20">
          <div className="animate-fade-up">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">
              Digital wedding invitations · Made in India
            </p>
            <h1 className="mt-5 font-display text-[2.8rem] font-medium leading-[1.05] text-charcoal sm:text-6xl lg:text-7xl">
              Every love story deserves a <em className="font-editorial font-normal text-rose-dark">beautiful</em> invitation.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Create an elegant wedding invitation and website in minutes — every function, both families, your story
              and RSVPs, shared with a single link.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/explore" className={buttonVariants({ size: "lg" })}>
                Explore designs
              </Link>
              <Link href="/how-it-works" className={buttonVariants({ size: "lg", variant: "outline" })}>
                See how it works
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Free to design · Pay only when you publish · No sign-up needed to browse
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
            <div className="absolute -left-4 top-10 w-[58%] -rotate-[8deg] overflow-hidden rounded-2xl opacity-90 shadow-[0_30px_60px_-30px_rgb(52_49_47/0.5)] sm:-left-10">
              <InvitationCard template={heroBack} content={sampleFor(heroBack)} />
            </div>
            <div className="relative ml-auto w-[70%] animate-fade-up [animation-delay:150ms]">
              <PhoneFrame className="max-w-none">
                <InvitationCard template={hero} content={sampleFor(hero)} />
              </PhoneFrame>
            </div>
            <div className="absolute -bottom-4 left-2 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-lg backdrop-blur sm:left-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">RSVP</p>
              <p className="font-display text-lg font-semibold">For every function</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section aria-labelledby="browse-style" className="border-y border-line bg-surface">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-center gap-2 px-5 py-5">
          <h2 id="browse-style" className="mr-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Browse by style
          </h2>
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/explore?category=${c.id}`}
              className="rounded-full border border-line px-4 py-2 text-sm hover:border-rose hover:bg-blush/40"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">Featured designs</p>
            <h2 className="mt-3 font-display text-4xl font-medium md:text-5xl">Invitations with a sense of occasion</h2>
          </div>
          <Link href="/explore" className={buttonVariants({ variant: "outline" })}>
            Explore all designs
          </Link>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TemplateCard key={t.slug} template={t} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream/70 py-20 md:py-28">
        <div className="mx-auto max-w-content px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-medium md:text-5xl">From first look to last RSVP</h2>
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-[var(--radius-card)] bg-surface p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl text-rose">{s.n}</span>
                  <s.Icon className="size-6 text-rose-dark" aria-hidden />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">Why Hitsim Studio</p>
            <h2 className="mt-3 font-display text-4xl font-medium md:text-5xl">Thoughtful in every detail</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Indian weddings are many celebrations in one. Your invitation should be too.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush/70 text-rose-dark">
                  <b.Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Editorial statement */}
      <section className="bg-charcoal py-20 text-center text-ivory md:py-24">
        <div className="mx-auto max-w-3xl px-5">
          <p className="font-editorial text-3xl italic leading-snug md:text-4xl">
            &ldquo;Your invitation is the first memory your guests have of your wedding. We make sure it&apos;s a
            beautiful one.&rdquo;
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-rose">The Hitsim Studio promise</p>
        </div>
      </section>

      {/* Pricing teaser + CTA */}
      <section className="mx-auto max-w-content px-5 py-20 md:py-28">
        <div className="grid items-center gap-10 rounded-[28px] bg-[linear-gradient(135deg,var(--hs-blush),var(--hs-cream))] p-8 md:grid-cols-[1.4fr_1fr] md:p-14">
          <div>
            <h2 className="font-display text-4xl font-medium md:text-5xl">Design for free. Publish from {formatPrice(fromPrice)}.</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-charcoal/80">
              Explore every design and build your invitation at no cost. Choose a one-time package only when you&apos;re
              ready to share it — no subscriptions.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link href="/explore" className={buttonVariants({ size: "lg" })}>
              Start with a design
            </Link>
            <Link href="/pricing" className={buttonVariants({ size: "lg", variant: "outline" })}>
              Compare packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
