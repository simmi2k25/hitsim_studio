/**
 * Template catalogue (Phase 1: static definitions).
 * In Phase 3 these move to the Template / TemplateVersion tables; the shape below
 * is the `definition` JSON a TemplateVersion will store.
 */

export const SECTION_TYPES = [
  "COVER",
  "COUPLE",
  "FAMILY",
  "STORY",
  "EVENT_LIST",
  "VENUE",
  "GALLERY",
  "VIDEO",
  "COUNTDOWN",
  "RSVP",
  "CONTACT",
  "FOOTER",
] as const;
export type SectionType = (typeof SECTION_TYPES)[number];

export const SECTION_LABELS: Record<SectionType, string> = {
  COVER: "Invitation cover",
  COUPLE: "Couple introduction",
  FAMILY: "Family introductions",
  STORY: "Our story",
  EVENT_LIST: "Multi-event schedule",
  VENUE: "Venue & directions",
  GALLERY: "Photo gallery",
  VIDEO: "Video",
  COUNTDOWN: "Countdown",
  RSVP: "RSVP for each function",
  CONTACT: "Contact the family",
  FOOTER: "Closing note",
};

export const CATEGORIES = [
  { id: "minimal", label: "Minimal & Elegant" },
  { id: "floral", label: "Floral & Pastel" },
  { id: "traditional", label: "Traditional Indian" },
  { id: "royal", label: "Royal Wedding" },
  { id: "modern", label: "Modern Luxury" },
  { id: "illustrated", label: "Illustrated & Artistic" },
  { id: "destination", label: "Destination Wedding" },
] as const;
export type TemplateCategory = (typeof CATEGORIES)[number]["id"];

/** Wedding tradition a design is made for ("universal" suits any ceremony). */
export const TRADITIONS = [
  { id: "hindu", label: "Hindu" },
  { id: "muslim", label: "Muslim" },
  { id: "sikh", label: "Sikh" },
  { id: "christian", label: "Christian" },
  { id: "south-indian", label: "South Indian" },
  { id: "universal", label: "Any ceremony" },
] as const;
export type TemplateTradition = (typeof TRADITIONS)[number]["id"];

export type ArtKey =
  | "ivory"
  | "blossom"
  | "marigold"
  | "jharokha"
  | "pastel"
  | "seaside"
  | "noir"
  | "storybook"
  | "kumkum"
  | "nikah"
  | "phulkari"
  | "kanjivaram"
  | "chapel"
  | "taare";

export interface TemplateTheme {
  /** Main text colour on the card */
  ink: string;
  /** Accent for dividers and small caps */
  accent: string;
  /** Secondary text */
  soft: string;
  /** Page background for the wedding website */
  page: string;
  /** Soft section background for the wedding website */
  pageAlt: string;
  /** Font for names */
  nameFont: "display" | "script" | "editorial";
}

export interface TemplateDefinition {
  slug: string;
  name: string;
  category: TemplateCategory;
  tradition: TemplateTradition;
  styles: string[];
  descriptor: string;
  description: string;
  /** Money is always integer paise */
  pricePaise: number;
  tier: "free" | "premium";
  art: ArtKey;
  theme: TemplateTheme;
  /** Where the text block sits on the 9:16 card, in % of card height */
  textArea: { top: number; bottom: number; inset: number };
  sections: SectionType[];
  version: number;
  featured: boolean;
}

export const templates: TemplateDefinition[] = [
  {
    slug: "jharokha-sunset",
    name: "Jharokha Sunset",
    category: "royal",
    tradition: "hindu",
    styles: ["Palace", "Lake view", "Arches"],
    descriptor: "Scalloped palace arch over a golden lake at dusk",
    description:
      "A regal invitation framed by a carved jharokha arch, glowing lanterns and a lakeside palace at sunset. Made for engagement ceremonies, sangeet nights and royal-style weddings.",
    pricePaise: 99900,
    tier: "premium",
    art: "jharokha",
    theme: {
      ink: "#5b2b2e",
      accent: "#b0813d",
      soft: "#7d5a52",
      page: "#fbf5ee",
      pageAlt: "#f4e6d6",
      nameFont: "display",
    },
    textArea: { top: 17, bottom: 60, inset: 16 },
    sections: ["COVER", "COUPLE", "FAMILY", "EVENT_LIST", "VENUE", "GALLERY", "COUNTDOWN", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "marigold-mandap",
    name: "Marigold Mandap",
    category: "traditional",
    tradition: "hindu",
    styles: ["Marigold", "Toran", "Festive"],
    descriptor: "Marigold torans, mango leaves and a blooming lotus",
    description:
      "Bright, auspicious and full of joy — marigold garlands and mango-leaf torans frame your names, with space for a blessing line and every function from haldi to pheras.",
    pricePaise: 49900,
    tier: "premium",
    art: "marigold",
    theme: {
      ink: "#7a1f2b",
      accent: "#c27a12",
      soft: "#8a5a3c",
      page: "#fff9ef",
      pageAlt: "#fbecd2",
      nameFont: "display",
    },
    textArea: { top: 22, bottom: 78, inset: 12 },
    sections: ["COVER", "COUPLE", "FAMILY", "EVENT_LIST", "VENUE", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "blush-blossom",
    name: "Blush Blossom",
    category: "floral",
    tradition: "universal",
    styles: ["Botanical", "Soft pink", "Romantic"],
    descriptor: "Cherry blossoms drifting over a soft blush canvas",
    description:
      "Delicate cherry-blossom branches and drifting petals on a warm blush background. Light, romantic and perfect for spring weddings and intimate ceremonies.",
    pricePaise: 0,
    tier: "free",
    art: "blossom",
    theme: {
      ink: "#4a3436",
      accent: "#b56d78",
      soft: "#7a6264",
      page: "#fdf6f5",
      pageAlt: "#f8e6e4",
      nameFont: "script",
    },
    textArea: { top: 24, bottom: 78, inset: 14 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "RSVP", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "seaside-vows",
    name: "Seaside Vows",
    category: "destination",
    tradition: "universal",
    styles: ["Beach", "Watercolour", "Drapes"],
    descriptor: "A floral arch and flowing drapes beside the sea",
    description:
      "A watercolour-inspired beach ceremony with a rose-covered arch, flowing drapes and a calm blue sea — made for Goa, Kerala and island destination weddings.",
    pricePaise: 99900,
    tier: "premium",
    art: "seaside",
    theme: {
      ink: "#35454f",
      accent: "#c48a8f",
      soft: "#5f7480",
      page: "#f7fafb",
      pageAlt: "#e7f0f3",
      nameFont: "script",
    },
    textArea: { top: 22, bottom: 63, inset: 22 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "COUNTDOWN", "RSVP", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "ivory-whisper",
    name: "Ivory Whisper",
    category: "minimal",
    tradition: "universal",
    styles: ["Minimal", "Serif", "Classic"],
    descriptor: "Quiet whitespace with a fine gilded frame",
    description:
      "Restrained and timeless: generous whitespace, refined serif typography and a hairline gold frame. Lets your names and details speak for themselves.",
    pricePaise: 0,
    tier: "free",
    art: "ivory",
    theme: {
      ink: "#34312f",
      accent: "#a88a5c",
      soft: "#756d68",
      page: "#faf8f4",
      pageAlt: "#f1e9df",
      nameFont: "display",
    },
    textArea: { top: 16, bottom: 84, inset: 14 },
    sections: ["COVER", "COUPLE", "EVENT_LIST", "VENUE", "RSVP", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "pastel-geometry",
    name: "Pastel Geometry",
    category: "floral",
    tradition: "universal",
    styles: ["Geometric", "Pastel", "Contemporary"],
    descriptor: "Playful pastel arches and circles, cleanly composed",
    description:
      "Modern pastel shapes — arches, circles and soft blocks — for couples who want something fresh and contemporary, with a compact timeline and gallery.",
    pricePaise: 49900,
    tier: "premium",
    art: "pastel",
    theme: {
      ink: "#3a3946",
      accent: "#8a9a7b",
      soft: "#6c6a78",
      page: "#f8f5f1",
      pageAlt: "#eef0e8",
      nameFont: "editorial",
    },
    textArea: { top: 25, bottom: 77, inset: 16 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "RSVP", "FOOTER"],
    version: 1,
    featured: false,
  },
  {
    slug: "noir-gilded",
    name: "Noir Gilded",
    category: "modern",
    tradition: "universal",
    styles: ["Art deco", "Black & gold", "Evening"],
    descriptor: "Charcoal and gold art-deco lines for a black-tie evening",
    description:
      "Sleek, dramatic and unmistakably luxurious: a deep charcoal canvas with fine gold art-deco fans and frames. Made for cocktail receptions and evening celebrations.",
    pricePaise: 149900,
    tier: "premium",
    art: "noir",
    theme: {
      ink: "#f3ece1",
      accent: "#c9a96a",
      soft: "#cfc4b4",
      page: "#1f1d1c",
      pageAlt: "#2a2725",
      nameFont: "display",
    },
    textArea: { top: 26, bottom: 80, inset: 15 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "VIDEO", "RSVP", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "storybook-chhatri",
    name: "Storybook Chhatri",
    category: "illustrated",
    tradition: "universal",
    styles: ["Illustrated", "Peach", "Chhatri"],
    descriptor: "A hand-drawn chhatri pavilion inside a soft peach oval",
    description:
      "A storybook illustration of a garden chhatri wrapped in peonies, set in a cream oval on warm peach. Playful and heartfelt, with a timeline that reads like a story.",
    pricePaise: 99900,
    tier: "premium",
    art: "storybook",
    theme: {
      ink: "#4a3a32",
      accent: "#b07a3f",
      soft: "#7a6458",
      page: "#fdf5ee",
      pageAlt: "#f7e3d3",
      nameFont: "display",
    },
    textArea: { top: 45, bottom: 86, inset: 20 },
    sections: ["COVER", "COUPLE", "FAMILY", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "RSVP", "FOOTER"],
    version: 1,
    featured: false,
  },
  {
    slug: "kumkum-patrika",
    name: "Kumkum Patrika",
    category: "traditional",
    tradition: "hindu",
    styles: ["Sindoor red", "Kalash", "Gold"],
    descriptor: "Sindoor red and gold, with a kalash of mango leaves",
    description:
      "The family wedding card, done properly: a deep kumkum-red invitation with gold borders, a kalash crowned with mango leaves and a row of diyas. Blessings come first, then your names — the way the elders like it.",
    pricePaise: 69900,
    tier: "premium",
    art: "kumkum",
    theme: { ink: "#f8e7c4", accent: "#e2b85c", soft: "#f0cfa0", page: "#fbf3e8", pageAlt: "#f6e2d2", nameFont: "display" },
    textArea: { top: 29, bottom: 83, inset: 14 },
    sections: ["COVER", "FAMILY", "COUPLE", "EVENT_LIST", "VENUE", "COUNTDOWN", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "noor-nikah",
    name: "Noor Nikah",
    category: "royal",
    tradition: "muslim",
    styles: ["Emerald", "Jaali", "Lanterns"],
    descriptor: "Emerald and gold, a pointed arch and glowing lanterns",
    description:
      "A graceful Nikah invitation in deep emerald: a gold pointed arch, a jaali lattice, hanging lanterns and a crescent moon. Room for the Bismillah, both families, and every function from Mehendi to Walima.",
    pricePaise: 99900,
    tier: "premium",
    art: "nikah",
    theme: { ink: "#f4ecd8", accent: "#d8b56d", soft: "#cfdccf", page: "#f6f3ea", pageAlt: "#e5eee8", nameFont: "script" },
    textArea: { top: 30, bottom: 84, inset: 17 },
    sections: ["COVER", "FAMILY", "COUPLE", "EVENT_LIST", "VENUE", "COUNTDOWN", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "phulkari-anand",
    name: "Phulkari",
    category: "traditional",
    tradition: "sikh",
    styles: ["Phulkari", "Embroidery", "Bright"],
    descriptor: "Bright phulkari embroidery bands on a warm cream card",
    description:
      "Inspired by the hand-embroidered phulkari dupatta: bold bands of magenta, saffron and gold stitched across the top and bottom, with a calm cream centre for your Anand Karaj details.",
    pricePaise: 69900,
    tier: "premium",
    art: "phulkari",
    theme: { ink: "#5a1a24", accent: "#c2185b", soft: "#7a4b3a", page: "#fff8ec", pageAlt: "#fbe8d4", nameFont: "display" },
    textArea: { top: 22, bottom: 79, inset: 13 },
    sections: ["COVER", "COUPLE", "FAMILY", "EVENT_LIST", "VENUE", "GALLERY", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: true,
  },
  {
    slug: "kanjivaram-kalyanam",
    name: "Kanjivaram",
    category: "traditional",
    tradition: "south-indian",
    styles: ["Silk saree", "Temple border", "Jasmine"],
    descriptor: "Ivory silk with a maroon-and-gold temple border",
    description:
      "Woven like a Kanjivaram silk saree: an ivory body, a maroon border with gold zari and temple spikes, strings of jasmine and a faint kolam. Made for South Indian weddings, muhurtham to reception.",
    pricePaise: 99900,
    tier: "premium",
    art: "kanjivaram",
    theme: { ink: "#5c1428", accent: "#b8862b", soft: "#7a5a48", page: "#fdf8ec", pageAlt: "#f6e9cf", nameFont: "display" },
    textArea: { top: 22, bottom: 80, inset: 17 },
    sections: ["COVER", "FAMILY", "COUPLE", "EVENT_LIST", "VENUE", "GALLERY", "COUNTDOWN", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: false,
  },
  {
    slug: "chapel-vows",
    name: "Chapel Vows",
    category: "minimal",
    tradition: "christian",
    styles: ["Church", "Stained glass", "Olive"],
    descriptor: "A stained-glass rose window and olive branches",
    description:
      "Soft and serene for a church wedding: a pastel stained-glass rose window under a gothic arch, with olive branches below. Space for a favourite verse, the ceremony and the reception.",
    pricePaise: 0,
    tier: "free",
    art: "chapel",
    theme: { ink: "#3d4038", accent: "#9c8a55", soft: "#6c7065", page: "#f8f7f2", pageAlt: "#eceee4", nameFont: "script" },
    textArea: { top: 36, bottom: 82, inset: 16 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "RSVP", "CONTACT", "FOOTER"],
    version: 1,
    featured: false,
  },
  {
    slug: "taaron-ki-raat",
    name: "Taaron Ki Raat",
    category: "modern",
    tradition: "universal",
    styles: ["Night sky", "String lights", "Sangeet"],
    descriptor: "Fairy lights and stars over a sleeping city",
    description:
      "For nights that go on till dawn: an indigo sky full of stars, strings of warm fairy lights and a crescent moon over a haveli skyline. Perfect for a sangeet, cocktail night or an evening wedding.",
    pricePaise: 79900,
    tier: "premium",
    art: "taare",
    theme: { ink: "#f6eedb", accent: "#f0c674", soft: "#c9c3e0", page: "#f5f3fa", pageAlt: "#e7e3f3", nameFont: "editorial" },
    textArea: { top: 31, bottom: 81, inset: 14 },
    sections: ["COVER", "COUPLE", "STORY", "EVENT_LIST", "VENUE", "GALLERY", "COUNTDOWN", "RSVP", "FOOTER"],
    version: 1,
    featured: false,
  },
];

export function getTemplate(slug: string) {
  return templates.find((t) => t.slug === slug);
}

export function categoryLabel(id: TemplateCategory) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(paise: number) {
  if (paise === 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

/* ------------------------------------------------------------------ */
/* Sample content — clearly labelled demo data used only for previews */
/* ------------------------------------------------------------------ */

export interface InvitationEvent {
  name: string;
  date: string;
  time: string;
  venue: string;
  dressCode?: string;
}

export interface InvitationContent {
  blessing?: string;
  heading: string;
  partnerOne: string;
  partnerTwo: string;
  joiner: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  story: string;
  families: { side: string; names: string }[];
  events: InvitationEvent[];
  partnerOneBio?: string;
  partnerTwoBio?: string;
  contacts?: { name: string; phone: string }[];
}

export const sampleContent: InvitationContent = {
  heading: "Together with their families",
  partnerOne: "Ras Malai",
  partnerTwo: "Dino",
  joiner: "&",
  dateLabel: "Saturday, 14 February 2027",
  timeLabel: "7 PM onwards",
  venueName: "The Lakeside Palace",
  venueCity: "Udaipur",
  story:
    "We met over a borrowed umbrella on a rainy Mumbai evening. Five monsoons later, we are ready to share every season of life — and we would love you to celebrate with us.",
  families: [
    { side: "Groom's family", names: "Mr. & Mrs. Rajesh Sharma" },
    { side: "Bride's family", names: "Mr. & Mrs. Vikram Iyer" },
  ],
  events: [
    { name: "Haldi", date: "Fri, 12 Feb", time: "10 AM", venue: "Garden Courtyard" },
    { name: "Mehendi & Sangeet", date: "Fri, 12 Feb", time: "6 PM", venue: "Moonlight Terrace" },
    { name: "Wedding Ceremony", date: "Sat, 14 Feb", time: "7 PM", venue: "Lakeside Lawns" },
    { name: "Reception", date: "Sun, 15 Feb", time: "8 PM", venue: "Grand Durbar Hall" },
  ],
};

/** Per-template sample tweaks so each preview feels designed for its style */
export function sampleFor(t: TemplateDefinition): InvitationContent {
  switch (t.art) {
    case "marigold":
      return { ...sampleContent, blessing: "॥ श्री गणेशाय नमः ॥", joiner: "weds" };
    case "jharokha":
      return { ...sampleContent, blessing: "॥ शुभ विवाह ॥", heading: "We cordially invite you to celebrate" };
    case "seaside":
      return { ...sampleContent, venueName: "Palm Shore Resort", venueCity: "Goa", timeLabel: "5 PM, at sunset" };
    case "noir":
      return { ...sampleContent, heading: "An evening of love and celebration", venueName: "The Imperial Ballroom", venueCity: "New Delhi", timeLabel: "8 PM, black tie" };
    case "storybook":
      return { ...sampleContent, heading: "Together with their families", venueName: "Rose Garden Estate", venueCity: "Jaipur" };
    case "pastel":
      return { ...sampleContent, heading: "Join us as we say I do", venueName: "The Glasshouse", venueCity: "Bengaluru" };
    case "kumkum":
      return { ...sampleContent, blessing: "॥ श्री गणेशाय नमः ॥", heading: "With the blessings of our elders", joiner: "weds", venueName: "Shubh Vatika", venueCity: "Varanasi" };
    case "nikah":
      return { ...sampleContent, blessing: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ", heading: "Invite you to the Nikah of", venueName: "Noor Mahal Gardens", venueCity: "Hyderabad", timeLabel: "After Maghrib" };
    case "phulkari":
      return { ...sampleContent, blessing: "ੴ", heading: "With Waheguru's blessings, the Anand Karaj of", venueName: "Gurdwara Sahib, Model Town", venueCity: "Amritsar", timeLabel: "10 AM" };
    case "kanjivaram":
      return { ...sampleContent, blessing: "Subha Muhurtham", heading: "With the blessings of the Almighty", joiner: "weds", venueName: "Sri Lakshmi Kalyana Mandapam", venueCity: "Chennai", timeLabel: "Muhurtham 9:15 AM" };
    case "chapel":
      return { ...sampleContent, blessing: "“Love is patient, love is kind”", heading: "Invite you to the holy matrimony of", venueName: "St. Mary's Church", venueCity: "Kochi", timeLabel: "4 PM, followed by reception" };
    case "taare":
      return { ...sampleContent, heading: "Dance with us under the stars", joiner: "&", venueName: "The Terrace, Umaid Haveli", venueCity: "Jodhpur", timeLabel: "8 PM till late" };
    default:
      return sampleContent;
  }
}
