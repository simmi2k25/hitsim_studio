import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CalendarDays, Clock, Heart, MapPin, Phone, Play, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InvitationContent, SectionType, TemplateDefinition } from "@/lib/templates";
import { InvitationCard } from "./invitation-card";

/**
 * Renders a full wedding website for a template + content.
 * Responsive with container queries, so it adapts to the frame it is placed in
 * (phone preview, desktop preview, or the real page) rather than to the viewport.
 *
 * `mode="preview"` disables guest interactions (RSVP) because nothing is published yet.
 */
export function WeddingSite({
  template,
  content,
  idPrefix,
  mode = "preview",
}: {
  template: TemplateDefinition;
  content: InvitationContent;
  idPrefix: string;
  mode?: "preview" | "live";
}) {
  const { theme } = template;
  const has = (s: SectionType) => template.sections.includes(s);
  const id = (s: string) => `${idPrefix}-${s}`;
  const nameClass =
    theme.nameFont === "script"
      ? "font-script"
      : theme.nameFont === "editorial"
        ? "font-editorial italic"
        : "font-display font-semibold";

  const vars = {
    "--site-ink": theme.ink,
    "--site-accent": theme.accent,
    "--site-soft": theme.soft,
    "--site-page": theme.page,
    "--site-alt": theme.pageAlt,
  } as CSSProperties;

  const nav = [
    has("STORY") && { href: `#${id("story")}`, label: "Our Story" },
    has("EVENT_LIST") && { href: `#${id("events")}`, label: "Events" },
    has("VENUE") && { href: `#${id("venue")}`, label: "Venue" },
    has("GALLERY") && { href: `#${id("gallery")}`, label: "Gallery" },
    has("RSVP") && { href: `#${id("rsvp")}`, label: "RSVP" },
  ].filter(Boolean) as { href: string; label: string }[];

  const preview = mode === "preview";
  const bios = [content.partnerOneBio, content.partnerTwoBio];
  const contacts = content.contacts ?? [];

  // Every section the renderer knows, drawn in the template's (customisable) order.
  const sections: Partial<Record<SectionType, () => ReactNode>> = {
    COUPLE: () => (
      <Section title="The Couple" alt>
        <div className="grid gap-5 @lg:grid-cols-2">
          {[content.partnerOne, content.partnerTwo].map((name, i) => (
            <div key={i} className="flex items-center gap-4 rounded-2xl bg-[var(--site-page)] p-5">
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[var(--site-accent)] font-display text-2xl text-[var(--site-accent)]"
                aria-hidden
              >
                {name.charAt(0)}
              </span>
              <div>
                <p className={cn("text-2xl", nameClass)}>{name}</p>
                {bios[i] ? (
                  <p className="text-sm text-[var(--site-soft)]">{bios[i]}</p>
                ) : (
                  preview && <p className="text-sm text-[var(--site-soft)]">A few words about {name} go here.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>
    ),
    FAMILY: () =>
      content.families.length > 0 || preview ? (
        <Section title="With the blessings of">
          {content.families.length > 0 ? (
            <div className="grid gap-4 text-center @lg:grid-cols-2">
              {content.families.map((f, i) => (
                <div key={i} className="rounded-2xl border border-[color-mix(in_srgb,var(--site-accent)_30%,transparent)] p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--site-soft)]">{f.side}</p>
                  <p className="mt-2 font-display text-xl">{f.names}</p>
                </div>
              ))}
            </div>
          ) : (
            <Placeholder>Family names appear here.</Placeholder>
          )}
        </Section>
      ) : null,
    STORY: () =>
      content.story || preview ? (
        <Section title="Our Story" anchor={id("story")} alt>
          {content.story ? (
            <p className="mx-auto max-w-xl whitespace-pre-line text-center leading-relaxed text-[var(--site-soft)]">
              {content.story}
            </p>
          ) : (
            <Placeholder>Your story appears here.</Placeholder>
          )}
        </Section>
      ) : null,
    EVENT_LIST: () =>
      content.events.length > 0 || preview ? (
        <Section title="Wedding Events" anchor={id("events")}>
          {content.events.length > 0 ? (
            <ol className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-4">
              {content.events.map((e, i) => (
                <li key={i} className="rounded-2xl bg-[var(--site-alt)] p-5 text-center">
                  <p className="font-display text-2xl">{e.name}</p>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-sm">
                    <CalendarDays className="size-4 text-[var(--site-accent)]" aria-hidden /> {e.date}
                  </p>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-sm">
                    <Clock className="size-4 text-[var(--site-accent)]" aria-hidden /> {e.time}
                  </p>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-[var(--site-soft)]">
                    <MapPin className="size-4 text-[var(--site-accent)]" aria-hidden /> {e.venue}
                  </p>
                  {e.dressCode && (
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--site-soft)]">Dress: {e.dressCode}</p>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <Placeholder>Your functions — Haldi, Mehendi, Sangeet and more — appear here.</Placeholder>
          )}
        </Section>
      ) : null,
    VENUE: () => (
        <Section title="Venue" anchor={id("venue")} alt>
          <div className="mx-auto max-w-md text-center">
            <MapPin className="mx-auto size-6 text-[var(--site-accent)]" aria-hidden />
            <p className="mt-2 font-display text-2xl">{content.venueName}</p>
            <p className="text-sm text-[var(--site-soft)]">{content.venueCity}, India</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${content.venueName} ${content.venueCity}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center rounded-full border border-[var(--site-accent)] px-5 text-sm text-[var(--site-accent)] hover:bg-[var(--site-accent)] hover:text-[var(--site-page)]"
            >
              Get directions
            </a>
          </div>
        </Section>
    ),
    GALLERY: () => (
        <Section title="Gallery" anchor={id("gallery")}>
          <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="flex aspect-[4/5] items-end rounded-xl p-3 text-[10px] uppercase tracking-[0.18em] text-[var(--site-soft)]"
                style={{
                  background: `linear-gradient(${135 + i * 30}deg, ${theme.pageAlt}, color-mix(in srgb, ${theme.accent} ${18 + (i % 3) * 8}%, ${theme.page}))`,
                }}
              >
                Your photo {i + 1}
              </div>
            ))}
          </div>
        </Section>
    ),
    VIDEO: () => (
        <Section title="Our Film" alt>
          <div className="mx-auto flex aspect-video max-w-2xl flex-col items-center justify-center gap-2 rounded-2xl bg-[var(--site-page)] text-sm text-[var(--site-soft)]">
            <span className="flex size-14 items-center justify-center rounded-full border border-[var(--site-accent)] text-[var(--site-accent)]">
              <Play className="size-6" aria-hidden />
            </span>
            Your pre-wedding video plays here
          </div>
        </Section>
    ),
    COUNTDOWN: () => (
        <Section title="Counting down">
          <div className="mx-auto grid max-w-md grid-cols-4 gap-3 text-center">
            {["Days", "Hours", "Minutes", "Seconds"].map((u) => (
              <div key={u} className="rounded-xl bg-[var(--site-alt)] py-4">
                <p className="font-display text-3xl">--</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--site-soft)]">{u}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-[var(--site-soft)]">The live countdown starts once your date is set.</p>
        </Section>
    ),
    RSVP: () => (
        <Section title="RSVP" anchor={id("rsvp")} alt>
          <form className="mx-auto max-w-md space-y-3" aria-describedby={id("rsvp-note")}>
            <fieldset disabled={mode === "preview"} className="space-y-3 disabled:opacity-70">
              <label className="block text-sm">
                <span className="mb-1 block text-[var(--site-soft)]">Your name</span>
                <input className="h-11 w-full rounded-lg border border-[color-mix(in_srgb,var(--site-accent)_40%,transparent)] bg-[var(--site-page)] px-3" />
              </label>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {["Joyfully attending", "Regretfully declining"].map((o) => (
                  <label key={o} className="flex items-center gap-2 rounded-lg border border-[color-mix(in_srgb,var(--site-accent)_40%,transparent)] p-3">
                    <input type="radio" name={id("rsvp-choice")} /> {o}
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="h-11 w-full rounded-lg bg-[var(--site-accent)] text-sm font-medium text-[var(--site-page)]"
              >
                Send RSVP
              </button>
            </fieldset>
            <p id={id("rsvp-note")} className="text-center text-xs text-[var(--site-soft)]">
              {mode === "preview"
                ? "Preview only — guests can reply here once your invitation is published."
                : "Kindly reply for each function you are invited to."}
            </p>
          </form>
        </Section>
    ),
    CONTACT: () =>
      contacts.length > 0 || preview ? (
        <Section title="Questions?">
          {contacts.length > 0 ? (
            <ul className="mx-auto flex max-w-xl flex-wrap justify-center gap-3">
              {contacts.map((c, i) => (
                <li key={i}>
                  <a
                    href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--site-accent)_40%,transparent)] px-4 py-2 text-sm hover:border-[var(--site-accent)]"
                  >
                    <Phone className="size-4 text-[var(--site-accent)]" aria-hidden />
                    <span>{c.name}</span>
                    <span className="text-[var(--site-soft)]">{c.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Placeholder>Family contact numbers appear here.</Placeholder>
          )}
        </Section>
      ) : null,
  };

  return (
    <div className="@container bg-[var(--site-page)] text-[var(--site-ink)]" style={vars}>
      {/* Top navigation */}
      <nav
        aria-label="Wedding website sections"
        className="sticky top-0 z-10 flex gap-5 overflow-x-auto whitespace-nowrap border-b border-[color-mix(in_srgb,var(--site-accent)_25%,transparent)] bg-[var(--site-page)]/90 px-5 py-3 text-[11px] uppercase tracking-[0.18em] backdrop-blur [scrollbar-width:none] @lg:justify-center @2xl:gap-8"
      >
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="text-[var(--site-soft)] hover:text-[var(--site-accent)]">
            {n.label}
          </a>
        ))}
      </nav>

      {/* COVER */}
      <header className="grid items-center gap-8 px-5 py-10 @lg:grid-cols-[1.1fr_1fr] @lg:px-10 @2xl:px-12 @lg:py-14">
        <div className="order-2 text-center @lg:order-1 @lg:text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--site-soft)]">{content.heading}</p>
          <h1 className={cn("mt-4 text-5xl leading-[1.05] @lg:text-6xl @3xl:text-7xl", nameClass)}>
            {content.partnerOne} <span className="font-script text-[var(--site-accent)]">&amp;</span>
            <br />
            {content.partnerTwo}
          </h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-[var(--site-accent)] @lg:justify-start">
            <span className="h-px w-12 bg-current" />
            <Heart className="size-3.5 fill-current" aria-hidden />
            <span className="h-px w-12 bg-current" />
          </div>
          <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--site-accent)]">
            {content.dateLabel}
          </p>
          <p className="mt-1 text-sm text-[var(--site-soft)]">
            {content.venueName}, {content.venueCity}
          </p>
        </div>
        <div className="order-1 mx-auto w-full max-w-[300px] @lg:order-2">
          <InvitationCard
            template={template}
            content={content}
            className="rounded-2xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]"
          />
        </div>
      </header>

      {template.sections.map((type) => {
        const render = sections[type];
        return render ? <Fragment key={type}>{render()}</Fragment> : null;
      })}

      <footer className="px-5 py-10 text-center">
        <p className={cn("text-3xl", nameClass)}>
          {content.partnerOne} &amp; {content.partnerTwo}
        </p>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[var(--site-soft)]">
          <Users className="size-3.5" aria-hidden /> We can&apos;t wait to celebrate with you
        </p>
        <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[var(--site-soft)] opacity-70">
          Made with Hitsim Studio
        </p>
      </footer>
    </div>
  );
}

function Section({
  title,
  children,
  anchor,
  alt,
}: {
  title: string;
  children: ReactNode;
  anchor?: string;
  alt?: boolean;
}) {
  return (
    <section id={anchor} className={cn("scroll-mt-12 px-5 py-12 @2xl:px-12", alt && "bg-[var(--site-alt)]")}>
      <h2 className="mb-2 text-center font-display text-3xl @2xl:text-4xl">{title}</h2>
      <div className="mx-auto mb-8 flex w-24 items-center justify-center gap-2 text-[var(--site-accent)]" aria-hidden>
        <span className="h-px flex-1 bg-current" />
        <Heart className="size-3 fill-current" />
        <span className="h-px flex-1 bg-current" />
      </div>
      {children}
    </section>
  );
}

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto max-w-md rounded-xl border border-dashed border-[color-mix(in_srgb,var(--site-accent)_45%,transparent)] px-4 py-6 text-center text-sm text-[var(--site-soft)]">
      {children}
    </p>
  );
}
