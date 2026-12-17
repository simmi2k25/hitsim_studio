/**
 * DRAFT legal content. Structure only — must be reviewed by a qualified
 * professional (Indian consumer protection, IT Act / DPDP Act, GST) before launch.
 */
export interface LegalDoc {
  slug: "terms" | "privacy" | "refunds";
  title: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const legalDocs: LegalDoc[] = [
  {
    slug: "terms",
    title: "Terms of service",
    summary: "The rules for using Hitsim Studio to create and share wedding invitations.",
    sections: [
      { heading: "Your account", body: "You are responsible for keeping your login details secure and for the content you publish. You must be at least 18 years old to buy a package." },
      { heading: "Your content", body: "You keep ownership of the names, photos, videos and text you add. You give us permission to store and display them only to provide the service. Only upload content you have the right to use." },
      { heading: "Designs", body: "Templates remain the property of Hitsim Studio or their licensors. A purchase gives you a licence to use the design for your own wedding invitation." },
      { heading: "Packages and hosting", body: "Each package states what it includes and how long your invitation stays online. These details are shown before you pay." },
      { heading: "Acceptable use", body: "Do not use the service for unlawful, misleading or abusive content, or to collect other people's data without their consent." },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy policy",
    summary: "What we collect, why, and the choices you have.",
    sections: [
      { heading: "What we collect", body: "Account details (name, email), the invitation content you create, guest details you add (names and optional phone or email), RSVP responses, and payment records from our payment provider. We never see or store your card or UPI details." },
      { heading: "Why we collect it", body: "To provide your invitation and RSVP features, process payments, send service emails and keep the platform secure." },
      { heading: "Who can see it", body: "Your published invitation is visible to anyone with the link. Guest contact details and RSVP lists are visible only to you and, for support, to authorised staff." },
      { heading: "Service providers", body: "We use trusted providers for hosting, database, media storage, email and payments. They process data only on our instructions." },
      { heading: "Your choices", body: "You can unpublish your invitation, export your data, or ask us to delete your account. Some payment records must be kept for legal and tax reasons." },
      { heading: "Analytics", body: "We measure page views and usage in aggregate. We do not send guest names, phone numbers or messages to analytics tools." },
    ],
  },
  {
    slug: "refunds",
    title: "Cancellation & refunds",
    summary: "How cancellations and refunds work for packages and premium designs.",
    sections: [
      { heading: "Before publishing", body: "The refund policy for purchases made before an invitation is published will be stated here before launch." },
      { heading: "After publishing", body: "The refund policy for published invitations will be stated here before launch." },
      { heading: "Failed or duplicate payments", body: "If you are charged but your purchase is not confirmed, or you are charged twice, contact us. Verified duplicate or failed charges are refunded to the original payment method." },
      { heading: "How refunds are paid", body: "Approved refunds are returned through our payment provider to the original payment method. Bank processing times vary." },
    ],
  },
];

export function getLegalDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}
