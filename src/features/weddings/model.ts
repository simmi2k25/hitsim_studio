import { z } from "zod";
import {
  SECTION_TYPES,
  getTemplate,
  sampleFor,
  type InvitationContent,
  type SectionType,
  type TemplateDefinition,
} from "@/lib/templates";

/**
 * The wedding project a customer edits.
 * Pure data + pure functions only — no storage, no React. The same schema
 * validates browser-saved drafts today and server writes once the database lands.
 */

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`);
const required = (max: number, message: string) => text(max).min(1, message);

/** "YYYY-MM-DD" that is a real calendar date */
export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
  .refine((v) => {
    const [y, m, d] = v.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, "Choose a valid date");

/** "HH:mm", 24-hour */
export const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a time");

export const familySchema = z.object({
  side: required(40, "Add a label, e.g. Groom's family"),
  names: required(160, "Add the family names"),
});

export const contactSchema = z.object({
  name: required(60, "Add a name"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9 ()-]{6,19}$/, "Enter a valid phone number"),
});

export const detailsSchema = z.object({
  partnerOne: required(40, "Add the first name"),
  partnerTwo: required(40, "Add the second name"),
  partnerOneBio: text(280),
  partnerTwoBio: text(280),
  heading: required(80, "Add an opening line"),
  joiner: required(12, "Add a joining word, e.g. & or weds"),
  blessing: text(80),
  weddingDate: z.union([isoDate, z.literal("")]),
  timeLabel: text(40),
  venueName: text(100),
  venueCity: text(60),
  story: text(1200),
  families: z.array(familySchema).max(4, "Up to 4 families"),
  contacts: z.array(contactSchema).max(4, "Up to 4 contacts"),
});
export type WeddingDetails = z.infer<typeof detailsSchema>;

export const eventSchema = z.object({
  id: z.string().min(1).max(64),
  name: required(60, "Name the function, e.g. Haldi"),
  date: isoDate,
  time: time24,
  venue: required(120, "Add the venue"),
  dressCode: text(80),
});
export type WeddingEvent = z.infer<typeof eventSchema>;
export const eventInputSchema = eventSchema.omit({ id: true });
export type WeddingEventInput = z.infer<typeof eventInputSchema>;
export const MAX_EVENTS = 12;

const sectionTypeSchema = z.enum(SECTION_TYPES);

export const designSchema = z.object({
  templateSlug: z.string().refine((s) => Boolean(getTemplate(s)), "Unknown design"),
  /** "" = use the template's own accent */
  accent: z.union([z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a colour like #9e6664"), z.literal("")]),
  sections: z.array(z.object({ type: sectionTypeSchema, visible: z.boolean() })),
});
export type WeddingDesign = z.infer<typeof designSchema>;

export const weddingSchema = z.object({
  id: z.string().min(1).max(64),
  schemaVersion: z.literal(1),
  title: required(80, "Give this invitation a name"),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  details: detailsSchema,
  events: z.array(eventSchema).max(MAX_EVENTS),
  design: designSchema,
});
export type Wedding = z.infer<typeof weddingSchema>;

export const newWeddingSchema = z.object({
  templateSlug: designSchema.shape.templateSlug,
  partnerOne: detailsSchema.shape.partnerOne,
  partnerTwo: detailsSchema.shape.partnerTwo,
  weddingDate: detailsSchema.shape.weddingDate,
  venueCity: detailsSchema.shape.venueCity,
});
export type NewWeddingInput = z.infer<typeof newWeddingSchema>;

/* ── Sections ─────────────────────────────────────────────────────────── */

/** Always first / always last; not hideable or movable. */
export const PINNED_SECTIONS: readonly SectionType[] = ["COVER", "FOOTER"];
export const isPinned = (s: SectionType) => PINNED_SECTIONS.includes(s);

/**
 * Sections for a template, keeping the customer's order and visibility for any
 * section the new template also supports. New sections are appended, visible.
 */
export function sectionsForTemplate(
  template: TemplateDefinition,
  previous: WeddingDesign["sections"] = [],
): WeddingDesign["sections"] {
  const supported = new Set(template.sections);
  const kept = previous.filter((s) => supported.has(s.type) && !isPinned(s.type));
  const keptTypes = new Set(kept.map((s) => s.type));
  const added = template.sections
    .filter((t) => !isPinned(t) && !keptTypes.has(t))
    .map((type) => ({ type, visible: true }));
  const middle = [...kept, ...added];
  const head = supported.has("COVER") ? [{ type: "COVER" as const, visible: true }] : [];
  const tail = supported.has("FOOTER") ? [{ type: "FOOTER" as const, visible: true }] : [];
  return [...head, ...middle, ...tail];
}

/** Move a non-pinned section up or down, staying between the pinned ones. */
export function moveSection(
  sections: WeddingDesign["sections"],
  type: SectionType,
  direction: -1 | 1,
): WeddingDesign["sections"] {
  const i = sections.findIndex((s) => s.type === type);
  const j = i + direction;
  if (i < 0 || isPinned(type) || j < 0 || j >= sections.length || isPinned(sections[j].type)) return sections;
  const next = [...sections];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

/* ── Creation ─────────────────────────────────────────────────────────── */

export function createWedding(input: NewWeddingInput, opts: { id: string; now: Date }): Wedding {
  const parsed = newWeddingSchema.parse(input);
  const template = getTemplate(parsed.templateSlug)!;
  const sample = sampleFor(template);
  const iso = opts.now.toISOString();
  return weddingSchema.parse({
    id: opts.id,
    schemaVersion: 1,
    title: `${parsed.partnerOne} & ${parsed.partnerTwo}`.slice(0, 80),
    createdAt: iso,
    updatedAt: iso,
    details: {
      partnerOne: parsed.partnerOne,
      partnerTwo: parsed.partnerTwo,
      partnerOneBio: "",
      partnerTwoBio: "",
      heading: sample.heading,
      joiner: sample.joiner,
      blessing: sample.blessing ?? "",
      weddingDate: parsed.weddingDate,
      timeLabel: "",
      venueName: "",
      venueCity: parsed.venueCity,
      story: "",
      families: [],
      contacts: [],
    },
    events: [],
    design: { templateSlug: template.slug, accent: "", sections: sectionsForTemplate(template) },
  });
}

/* ── Rendering ────────────────────────────────────────────────────────── */

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const shortDateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function toUtcDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "2027-02-14" → "Sunday, 14 February 2027" (calendar date, no time-zone drift) */
export function formatDateLabel(iso: string) {
  return isoDate.safeParse(iso).success ? dateFormatter.format(toUtcDate(iso)) : "";
}

/** "2027-02-14" → "Sun 14 Feb" */
export function formatShortDate(iso: string) {
  return isoDate.safeParse(iso).success ? shortDateFormatter.format(toUtcDate(iso)) : "";
}

/** "19:30" → "7:30 PM", "07:00" → "7 AM" */
export function formatTimeLabel(hhmm: string) {
  if (!time24.safeParse(hhmm).success) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Events sorted by date then time (stable for equal keys). */
export function sortEvents(events: WeddingEvent[]) {
  return [...events].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
}

/** What the renderer draws, derived from the editable wedding. */
export function toInvitationContent(w: Wedding): InvitationContent {
  const d = w.details;
  return {
    blessing: d.blessing || undefined,
    heading: d.heading,
    partnerOne: d.partnerOne,
    partnerTwo: d.partnerTwo,
    joiner: d.joiner,
    dateLabel: formatDateLabel(d.weddingDate) || "Date to be announced",
    timeLabel: d.timeLabel,
    venueName: d.venueName || "Venue to be announced",
    venueCity: d.venueCity,
    story: d.story,
    families: d.families,
    events: sortEvents(w.events).map((e) => ({
      name: e.name,
      date: formatShortDate(e.date),
      time: formatTimeLabel(e.time),
      venue: e.venue,
      dressCode: e.dressCode || undefined,
    })),
    partnerOneBio: d.partnerOneBio || undefined,
    partnerTwoBio: d.partnerTwoBio || undefined,
    contacts: d.contacts,
  };
}

/** The template as this wedding customises it: accent colour + section order/visibility. */
export function toRenderTemplate(w: Wedding): TemplateDefinition {
  const base = getTemplate(w.design.templateSlug);
  if (!base) throw new Error(`Unknown template ${w.design.templateSlug}`);
  const supported = new Set(base.sections);
  return {
    ...base,
    theme: { ...base.theme, accent: w.design.accent || base.theme.accent },
    sections: w.design.sections.filter((s) => s.visible && supported.has(s.type)).map((s) => s.type),
  };
}

/* ── Readiness checklist ──────────────────────────────────────────────── */

export interface ChecklistItem {
  id: "names" | "date" | "venue" | "events" | "families" | "story";
  label: string;
  done: boolean;
  href: "details" | "events";
  optional?: boolean;
}

export function weddingChecklist(w: Wedding): ChecklistItem[] {
  const d = w.details;
  return [
    { id: "names", label: "Couple names", done: Boolean(d.partnerOne && d.partnerTwo), href: "details" },
    { id: "date", label: "Wedding date", done: Boolean(d.weddingDate), href: "details" },
    { id: "venue", label: "Venue and city", done: Boolean(d.venueName && d.venueCity), href: "details" },
    { id: "events", label: "At least one function", done: w.events.length > 0, href: "events" },
    { id: "families", label: "Family names", done: d.families.length > 0, href: "details", optional: true },
    { id: "story", label: "Your story", done: Boolean(d.story), href: "details", optional: true },
  ];
}

/* ── Events ───────────────────────────────────────────────────────────── */

export const EVENT_SUGGESTIONS = ["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"] as const;

export function addEvent(w: Wedding, input: WeddingEventInput, id: string): Wedding {
  if (w.events.length >= MAX_EVENTS) throw new Error(`Up to ${MAX_EVENTS} functions`);
  return { ...w, events: [...w.events, eventSchema.parse({ ...input, id })] };
}

export function updateEvent(w: Wedding, id: string, input: WeddingEventInput): Wedding {
  if (!w.events.some((e) => e.id === id)) throw new Error("Function not found");
  return { ...w, events: w.events.map((e) => (e.id === id ? eventSchema.parse({ ...input, id }) : e)) };
}

export function removeEvent(w: Wedding, id: string): Wedding {
  return { ...w, events: w.events.filter((e) => e.id !== id) };
}
