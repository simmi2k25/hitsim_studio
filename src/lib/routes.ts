/** Central place for URLs that cross the public / signed-in boundary. */

/** Where a customer lands to start a wedding from a template. */
export function newWeddingPath(templateSlug: string) {
  return `/dashboard/weddings/new?template=${encodeURIComponent(templateSlug)}`;
}

/**
 * "Use this design".
 * Preview mode (no accounts yet): straight into the editor; drafts live in the browser.
 * Phase 2: signed-out visitors go to sign-up first and return here — swap to
 * `/register?callbackUrl=${encodeURIComponent(newWeddingPath(templateSlug))}`.
 */
export function designStartHref(templateSlug: string) {
  return newWeddingPath(templateSlug);
}

/** Only allow same-site relative callback URLs (prevents open redirects). */
export function safeCallbackUrl(value: unknown, fallback = "/dashboard") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
