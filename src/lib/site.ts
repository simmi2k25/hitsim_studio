/** Public business details. Set these in the environment before launch. */
export const site = {
  name: "Hitsim Studio",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || undefined,
  supportWhatsApp: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || undefined, // E.164 digits, e.g. 919876543210
};
