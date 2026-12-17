/**
 * Package catalogue (Phase 1: static, for the pricing page).
 * Phase 9 moves these into the `Package` table; checkout will ALWAYS read
 * prices from the database on the server, never from this file or the client.
 * Prices are planning hypotheses from docs/PRD.md §7.
 */
export interface PackagePlan {
  code: "ESSENTIAL" | "CLASSIC" | "SIGNATURE" | "LUXURY";
  name: string;
  pricePaise: number;
  tagline: string;
  highlighted?: boolean;
  features: string[];
  limits: { guests: string; photos: string; videos: string; templates: string };
}

export const packages: PackagePlan[] = [
  {
    code: "ESSENTIAL",
    name: "Essential",
    pricePaise: 49_900,
    tagline: "A beautiful invitation, simply shared",
    features: ["1 wedding website", "Free templates", "Core sections", "Shareable link & QR code", "RSVP for one event"],
    limits: { guests: "100", photos: "20", videos: "—", templates: "Free" },
  },
  {
    code: "CLASSIC",
    name: "Classic",
    pricePaise: 99_900,
    tagline: "Every function, one elegant link",
    highlighted: true,
    features: [
      "Everything in Essential",
      "Premium templates",
      "Multiple events (haldi to reception)",
      "RSVP per event",
      "Photo gallery",
    ],
    limits: { guests: "300", photos: "60", videos: "—", templates: "Premium" },
  },
  {
    code: "SIGNATURE",
    name: "Signature",
    pricePaise: 199_900,
    tagline: "Guest management made effortless",
    features: ["Everything in Classic", "Guest list CSV import & export", "RSVP analytics", "1 video (up to 100 MB)"],
    limits: { guests: "800", photos: "150", videos: "1", templates: "Premium" },
  },
  {
    code: "LUXURY",
    name: "Luxury",
    pricePaise: 349_900,
    tagline: "The complete premium experience",
    features: ["Everything in Signature", "All templates", "Advanced styling", "Up to 3 videos", "Priority support"],
    limits: { guests: "Unlimited", photos: "400", videos: "3", templates: "All" },
  },
];
