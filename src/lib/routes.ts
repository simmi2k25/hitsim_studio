/** Central place for URLs that cross the public / signed-in boundary. */

/** Where a customer lands to start a wedding from a template (signed-in area, Phase 4). */
export function newWeddingPath(templateSlug: string) {
  return `/dashboard/weddings/new?template=${encodeURIComponent(templateSlug)}`;
}

/**
 * "Use this design": signed-out visitors go to sign-up first and are then
 * returned to the new-wedding flow with the design pre-selected.
 */
export function designStartHref(templateSlug: string) {
  return `/register?callbackUrl=${encodeURIComponent(newWeddingPath(templateSlug))}`;
}

/** Only allow same-site relative callback URLs (prevents open redirects). */
export function safeCallbackUrl(value: unknown, fallback = "/dashboard") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
