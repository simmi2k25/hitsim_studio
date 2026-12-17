import { describe, expect, it } from "vitest";
import {
  addEvent,
  createWedding,
  formatDateLabel,
  formatTimeLabel,
  isoDate,
  moveSection,
  removeEvent,
  sectionsForTemplate,
  sortEvents,
  toInvitationContent,
  toRenderTemplate,
  updateEvent,
  weddingChecklist,
  weddingSchema,
  type Wedding,
} from "@/features/weddings/model";
import { getTemplate } from "@/lib/templates";

const NOW = new Date("2026-12-18T10:00:00.000Z");
const make = (over: Partial<Parameters<typeof createWedding>[0]> = {}) =>
  createWedding(
    { templateSlug: "marigold-mandap", partnerOne: "Rohan", partnerTwo: "Ishita", weddingDate: "", venueCity: "", ...over },
    { id: "w1", now: NOW },
  );
const haldi = { name: "Haldi", date: "2027-11-20", time: "10:30", venue: "Courtyard", dressCode: "Yellow" };

describe("createWedding", () => {
  it("creates a valid draft with template defaults", () => {
    const w = make();
    expect(weddingSchema.safeParse(w).success).toBe(true);
    expect(w.title).toBe("Rohan & Ishita");
    expect(w.details.joiner).toBe("weds"); // Marigold's traditional wording
    expect(w.details.blessing).toContain("गणेशाय");
    expect(w.createdAt).toBe(NOW.toISOString());
    expect(w.events).toEqual([]);
  });

  it("starts with every template section visible, cover first and footer last", () => {
    const w = make();
    const t = getTemplate("marigold-mandap")!;
    expect(w.design.sections.map((s) => s.type).sort()).toEqual([...t.sections].sort());
    expect(w.design.sections[0].type).toBe("COVER");
    expect(w.design.sections.at(-1)?.type).toBe("FOOTER");
    expect(w.design.sections.every((s) => s.visible)).toBe(true);
  });

  it("rejects missing names and unknown templates", () => {
    expect(() => make({ partnerOne: "  " })).toThrow();
    expect(() => make({ templateSlug: "nope" })).toThrow();
  });
});

describe("dates and times", () => {
  it("validates real calendar dates only", () => {
    expect(isoDate.safeParse("2027-02-14").success).toBe(true);
    expect(isoDate.safeParse("2027-02-30").success).toBe(false);
    expect(isoDate.safeParse("14/02/2027").success).toBe(false);
  });

  it("formats labels without time-zone drift", () => {
    expect(formatDateLabel("2027-02-14")).toBe("Sunday, 14 February 2027");
    expect(formatDateLabel("")).toBe("");
    expect(formatTimeLabel("19:30")).toBe("7:30 PM");
    expect(formatTimeLabel("07:00")).toBe("7 AM");
    expect(formatTimeLabel("00:15")).toBe("12:15 AM");
    expect(formatTimeLabel("12:00")).toBe("12 PM");
  });
});

describe("events", () => {
  it("adds, updates and removes functions", () => {
    let w = addEvent(make(), haldi, "e1");
    expect(w.events).toHaveLength(1);
    w = updateEvent(w, "e1", { ...haldi, time: "11:00" });
    expect(w.events[0].time).toBe("11:00");
    w = removeEvent(w, "e1");
    expect(w.events).toEqual([]);
  });

  it("validates function input", () => {
    expect(() => addEvent(make(), { ...haldi, venue: "" }, "e1")).toThrow();
    expect(() => addEvent(make(), { ...haldi, time: "25:00" }, "e1")).toThrow();
    expect(() => updateEvent(make(), "missing", haldi)).toThrow();
  });

  it("caps the number of functions", () => {
    let w = make();
    for (let i = 0; i < 12; i++) w = addEvent(w, haldi, `e${i}`);
    expect(() => addEvent(w, haldi, "e13")).toThrow();
  });

  it("sorts by date, then time", () => {
    const w = [
      { ...haldi, id: "a", date: "2027-11-20", time: "19:00" },
      { ...haldi, id: "b", date: "2027-11-19", time: "20:00" },
      { ...haldi, id: "c", date: "2027-11-20", time: "10:00" },
    ];
    expect(sortEvents(w).map((e) => e.id)).toEqual(["b", "c", "a"]);
  });
});

describe("sections", () => {
  it("moves sections but never past the pinned cover/footer", () => {
    const s = make().design.sections;
    const second = s[1].type;
    expect(moveSection(s, second, -1)).toBe(s); // can't move above COVER
    const moved = moveSection(s, s[2].type, -1);
    expect(moved[1].type).toBe(s[2].type);
    expect(moveSection(s, "COVER", 1)).toBe(s);
  });

  it("keeps order and visibility when switching templates, dropping unsupported ones", () => {
    const from = getTemplate("jharokha-sunset")!;
    const to = getTemplate("marigold-mandap")!;
    let sections = sectionsForTemplate(from);
    sections = sections.map((x) => (x.type === "VENUE" ? { ...x, visible: false } : x));
    const next = sectionsForTemplate(to, sections);
    expect(next.map((x) => x.type).every((t) => to.sections.includes(t))).toBe(true);
    expect(next.find((x) => x.type === "VENUE")?.visible).toBe(false);
    expect(next[0].type).toBe("COVER");
    expect(next.at(-1)?.type).toBe("FOOTER");
  });
});

describe("rendering", () => {
  it("derives display content with sensible fallbacks", () => {
    const c = toInvitationContent(make());
    expect(c.dateLabel).toBe("Date to be announced");
    expect(c.venueName).toBe("Venue to be announced");
    const w: Wedding = { ...addEvent(make({ weddingDate: "2027-11-20" }), haldi, "e1") };
    const c2 = toInvitationContent(w);
    expect(c2.dateLabel).toBe("Saturday, 20 November 2027");
    expect(c2.events[0]).toMatchObject({ name: "Haldi", date: "Sat 20 Nov", time: "10:30 AM", dressCode: "Yellow" });
  });

  it("applies accent colour and hides sections", () => {
    const base = make();
    const w: Wedding = {
      ...base,
      design: {
        ...base.design,
        accent: "#2f5d50",
        sections: base.design.sections.map((s) => (s.type === "FAMILY" ? { ...s, visible: false } : s)),
      },
    };
    const t = toRenderTemplate(w);
    expect(t.theme.accent).toBe("#2f5d50");
    expect(t.sections).not.toContain("FAMILY");
    expect(toRenderTemplate(base).theme.accent).toBe(getTemplate("marigold-mandap")!.theme.accent);
  });
});

describe("checklist", () => {
  it("tracks essentials", () => {
    const essentials = (w: Wedding) => weddingChecklist(w).filter((c) => !c.optional && !c.done).map((c) => c.id);
    expect(essentials(make())).toEqual(["date", "venue", "events"]);
    const ready = addEvent(make({ weddingDate: "2027-11-20", venueCity: "Jaipur" }), haldi, "e1");
    ready.details.venueName = "Samode Haveli";
    expect(essentials(ready)).toEqual([]);
  });
});
