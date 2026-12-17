# Hitsim Studio — Application Architecture

## 1. System overview

```mermaid
flowchart LR
  V[Visitor / Guest browser] -->|HTTPS| R[Render web service<br/>Next.js 16 · Node 22]
  C[Customer / Admin browser] -->|HTTPS + session cookie| R
  R --> S[Domain services<br/>src/server/services]
  S --> P[(Neon PostgreSQL<br/>via Prisma 7)]
  S --> CL[Cloudinary<br/>images + video]
  S --> RZ[Razorpay Orders API]
  S --> RS[Resend email]
  RZ -->|signed webhook| R
  C -->|signed direct upload| CL
```

One Render web service runs the whole Next.js app (marketing, dashboard, editor, public wedding pages, admin, API). Neon is the only stateful dependency we operate; Cloudinary, Razorpay and Resend are managed providers reached through adapters.

## 2. Layers and boundaries

| Layer | Location | Rules |
|---|---|---|
| Routes & layouts | `src/app/**` | Thin. Parse params, call a service or guard, render. |
| UI components | `src/components/**` | Presentational. No Prisma, no secrets, no business rules. |
| Server actions & route handlers | `src/app/**/actions.ts`, `src/app/api/**/route.ts` | Validate input with Zod → call guard → call service → map result. |
| Domain services | `src/server/services/*.ts` | All business logic: weddings, invitations, templates, guests, RSVP, orders, entitlements, media, admin. Take an explicit `actor`. |
| Data access | `src/server/db.ts` + inside services | Single Prisma client (Neon adapter). Owner filters in every wedding-scoped query. |
| Integrations | `src/server/integrations/{razorpay,cloudinary,resend}.ts` | Only place that imports provider SDKs. Easy to mock in tests. |
| Validation | `src/lib/validation/*.ts` | Zod schemas shared by forms (client) and services (server). |
| Auth | `src/server/auth/*` | Auth.js config, `guards.ts` (requireUser / requireRole / requireWeddingOwner). |
| Template rendering | `src/features/invitation-renderer/*` | Pure: `(templateDefinition, content, theme) → React tree`. Shared by preview and public page; contains no editor code. |

`import "server-only"` is placed at the top of every file in `src/server/` so it can never be bundled for the browser.

## 3. Folder structure

```
src/
  app/
    (marketing)/            # public, editorial layout
      page.tsx              # home
      explore/              # template grid + filters (public)
      templates/[slug]/     # template detail + live preview (public)
      pricing/ how-it-works/ faq/ about/ contact/ legal/[doc]/
    (auth)/                 # login, register, forgot-password, reset-password, verify-email
    (app)/                  # authenticated SaaS layout
      dashboard/            # overview
      dashboard/weddings/   # list, new, [id] workspace, [id]/guests, [id]/rsvp, [id]/media
      dashboard/orders/  dashboard/settings/
      checkout/[weddingId]/
    editor/[weddingId]/     # focused full-screen editor
    wedding/[slug]/         # PUBLIC published invitation (own minimal layout)
    admin/                  # admin console (own layout, server role check)
    api/
      auth/[...nextauth]/   # Auth.js
      public/rsvp/          # guest RSVP (rate-limited)
      uploads/sign/         # Cloudinary signature
      checkout/  payments/verify/
      webhooks/razorpay/    # raw-body HMAC verification
      export/guests/        # CSV stream
  components/
    ui/                     # shadcn/ui primitives (brand-themed)
    site/  dashboard/  editor/  admin/  invitation/
  features/
    invitation-renderer/    # section components + renderer registry
  server/
    auth/  services/  integrations/  db.ts  rate-limit.ts  audit.ts
  lib/
    validation/  money.ts  dates.ts  slug.ts  csv.ts
  proxy.ts                  # optimistic route gating (Next 16 name for middleware)
prisma/
  schema.prisma  migrations/  seed.ts
tests/
  unit/  integration/  e2e/
```

## 4. Public vs. protected routes

| Access | Routes |
|---|---|
| Public | `/`, `/explore`, `/templates/[slug]`, `/pricing`, `/how-it-works`, `/faq`, `/about`, `/contact`, `/legal/*`, `/wedding/[slug]` (published only), `/api/public/*`, `/api/webhooks/*` |
| Signed-in customer | `/dashboard/**`, `/editor/**`, `/checkout/**`, `/api/uploads/*`, `/api/checkout`, `/api/payments/*`, `/api/export/*` |
| ADMIN / SUPER_ADMIN | `/admin/**`, `/api/admin/**` |

Two lines of defence:
1. **`proxy.ts`** — reads the session cookie and redirects signed-out users to `/login?callbackUrl=…`. This is only a UX shortcut.
2. **Server guards** — every page, server action and route handler calls `requireUser()` / `requireRole()` / `requireWeddingOwner(weddingId)`. This is the real enforcement. A missing or foreign wedding returns **404** (not 403) to avoid revealing that it exists.

"Use this design" on a public template links to `/dashboard/weddings/new?template=<slug>`; signed-out visitors are sent to sign up and returned to that URL afterwards.

## 5. Authentication
- Auth.js v5 with `@auth/prisma-adapter`; providers: **Credentials** (email + password, hashed with Argon2id via `@node-rs/argon2`) and **Google**.
- **JWT session strategy** (required by the Credentials provider). The token carries `userId`, `role` and `sessionVersion`; the JWT callback re-checks `sessionVersion` against the DB at most every 5 minutes, so "sign out everywhere", password change and suspension revoke sessions.
- Cookies: `Secure`, `HttpOnly`, `SameSite=Lax`, on HTTPS in production.
- Email verification and password reset use single-use hashed tokens with expiry (`VerificationToken`, `PasswordResetToken`); emails via Resend.
- Role is read from the database/token on the server only — never from the client.

## 6. Template system
A template is **metadata + a versioned definition**, not a hard-coded page.

- `Template` — slug, name, category, tags, description, pricePaise, tier (FREE/PREMIUM), preview media, active flag.
- `TemplateVersion.definition` (JSON, Zod-validated) —
  `{ renderer: "coded" | "image", artKey?, backgroundAssetId?, textZones, themeTokens, fonts, allowedSections, defaultSections }`.
- **Coded** templates use art/components from `features/invitation-renderer/art` (like the six SVG designs already written).
- **Image** templates use an uploaded background (e.g. licensed stock art) plus text zones positioned in % — so an admin can add a design without a code deploy.
- An `Invitation` pins a `templateVersionId`, so publishing a new template version never changes existing invitations. Customers can opt in to upgrade.
- The **renderer** is a pure function used by: template detail previews (sample content), the editor preview (draft content) and `/wedding/[slug]` (published snapshot).

## 7. Editor and autosave
- Structured forms per section (React Hook Form + Zod) on the left, live preview on the right; on mobile, tabs/bottom-sheet with a preview toggle.
- Changes update local state immediately (instant preview) and are saved by a debounced (≈1.2 s) server action `saveInvitationDraft(invitationId, patch, baseRevision)`.
- **Optimistic concurrency:** `Invitation.revision` increments on each save; a stale `baseRevision` returns 409 and the editor offers reload/merge.
- **Recovery:** unsaved patches are mirrored to `localStorage` per invitation; on load, a newer local draft offers "Restore unsaved changes".
- **Snapshots:** `InvitationSnapshot` saved on publish and every N minutes of editing (kept: last 20) for "Restore version".
- Status chip: Saving… / Saved / Offline / Couldn't save — Retry.

## 8. Publishing
`publishInvitation(actor, invitationId, slug)` in one transaction: ownership → checklist (required fields, at least one event, valid media) → entitlement for template tier → slug unique and not reserved → copy draft to `publishedContent` → set `status=PUBLISHED`, `publishedAt` → audit → `revalidatePath('/wedding/'+slug)`. Unpublish sets `status=UNPUBLISHED` and keeps everything else. The public route reads **only** `publishedContent`.

## 9. Guests and RSVP
- `Guest` (per wedding) ↔ `WeddingEvent` via `GuestEventInvite` (unique per guest+event, holds a random `rsvpToken`).
- Personal link: `/wedding/[slug]?invite=<token>` shows only that guest's events and pre-fills the name.
- Open RSVP (owner toggle): guest types name + phone; creates a guest record marked `source=PUBLIC_FORM`.
- `POST /api/public/rsvp` — Zod-validated, rate-limited per IP + token, honeypot field, party size ≤ allowed, upsert `RSVP` in a transaction. Never returns other guests' data.
- CSV import: parse with `papaparse` on the server, validate each row with Zod, return row-level errors, insert valid rows in a transaction. Export streams CSV (owner only).

## 10. Payments (Razorpay)

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as Next.js server
  participant RZ as Razorpay
  B->>A: POST /api/checkout {weddingId, packageCode, coupon, idempotencyKey}
  A->>A: requireWeddingOwner · price from DB · apply coupon
  A->>A: create Order(PENDING) + OrderItems (price snapshot)
  A->>RZ: orders.create(amount paise, receipt=order.id)
  A-->>B: {razorpayOrderId, keyId, amount}
  B->>RZ: Checkout.js payment
  RZ-->>B: payment_id + signature
  B->>A: POST /api/payments/verify
  A->>A: HMAC_SHA256(order_id|payment_id, KEY_SECRET) check
  A->>A: tx: Payment CAPTURED · Order PAID · grant Entitlement
  RZ->>A: webhook payment.captured / refund.processed
  A->>A: verify X-Razorpay-Signature on raw body · WebhookEvent unique id · same idempotent finalize
```

- Amount is **always** computed on the server from `Package.pricePaise` / `Template.pricePaise`; the client never sends a price.
- `finalizePayment()` is idempotent: if the order is already `PAID`, it returns without side effects. Both the verify call and the webhook use it, so whichever arrives first wins.
- The browser callback is informational; the dashboard shows "Confirming payment…" until the server records success.
- Refunds are triggered from admin, confirmed by `refund.processed` webhook, and revoke entitlements per policy.

## 11. Media
- `POST /api/uploads/sign` → requireWeddingOwner → check package limits (count, bytes, video allowed) → return a Cloudinary signature scoped to folder `weddings/<weddingId>/`, allowed formats and max size.
- Browser uploads directly to Cloudinary; then calls `registerMedia()` which re-fetches the asset from the Cloudinary Admin API to confirm type/size/folder before saving `Media`.
- Images delivered with `f_auto,q_auto,w_<n>`; videos with adaptive streaming and a poster frame. No binaries in Postgres.

## 12. Email and notifications
Resend + React Email templates: verify email, reset password, order receipt, invitation published, RSVP received (owner, opt-out), RSVP confirmation (guest, optional). Sent after the DB transaction commits; failures are logged and retried, never block the user flow. `Notification` rows power the dashboard bell.

## 13. Security controls

| Threat | Control |
|---|---|
| IDOR on weddings/guests/media | `requireWeddingOwner` + owner filter in every query; 404 on mismatch; integration tests |
| Privilege escalation | Role from DB/JWT only; admin routes check role server-side; only SUPER_ADMIN changes roles |
| Payment spoofing | Server-side pricing, signature verification, webhook HMAC on raw body, idempotency |
| Malicious uploads | Signed, folder-scoped uploads, format/size allowlist, server re-verification |
| XSS | React escaping; rich text limited to a whitelist and sanitized; no `dangerouslySetInnerHTML` with user input |
| CSRF | Server actions are same-origin; route handlers check `Origin`; Auth.js CSRF token |
| Abuse / spam | Postgres-backed rate limits (`RateLimit` table) on auth, RSVP, contact; honeypots |
| Data exposure | Public DTOs built explicitly (no spreading Prisma rows); guest contact data never public |
| Admin misuse | Least privilege, `AuditLog` on every admin and payment action |
| Secret leakage | Env vars on Render only; `.env*` git-ignored; `server-only` imports |
| Headers | CSP, HSTS, `X-Frame-Options: DENY` (except embeddable preview), `Referrer-Policy` via `next.config.ts` headers |

## 14. Caching and performance (Cache Components)
- Marketing pages and template detail pages are prerendered; template data uses `"use cache"` with tag `templates`, invalidated by `revalidateTag` from admin.
- `/wedding/[slug]` is cached per slug with tag `wedding:<id>`, invalidated on publish/unpublish/RSVP-settings change. View counting happens in a separate non-blocking request so pages stay cacheable.
- Anything reading the session (`cookies()`) is wrapped in `<Suspense>` as Cache Components requires.
- On Render (single long-lived Node process) the Next.js cache lives on local disk; it is rebuilt after each deploy — acceptable for MVP.

## 15. Deployment (Render + Neon)
- **Render web service**: build `npm ci && npx prisma generate && npm run build`; start `npm run start`; health check `/api/health`.
- **Migrations**: `npx prisma migrate deploy` as the Render *pre-deploy command* (paid instance types). On the free plan, run it at the start of the build command instead.
- **Neon**: `DATABASE_URL` = pooled connection (runtime); `DIRECT_URL` = direct connection (migrations). Separate Neon branch for development/preview.
- Free-tier caveats: Render free services sleep after inactivity (~50 s cold start) and Neon free computes auto-suspend — use a paid Render instance for launch.
- Razorpay webhook URL: `https://<domain>/api/webhooks/razorpay` (separate test and live secrets).
- A `render.yaml` blueprint is added in Phase 11.

## 16. Observability
Structured server logs (Render log stream), Sentry for errors (optional DSN), `/api/health` (DB ping), admin view of failed webhooks and failed emails.

## 17. Compatibility notes (checked 17 Dec 2026)
| Item | Note |
|---|---|
| Next.js 16.5 | `params`/`searchParams` are Promises; `middleware` is now `proxy.ts`; Cache Components enabled in `next.config.ts` (session reads need `<Suspense>`). |
| Auth.js | `next-auth@5` is still **beta** (5.0.0-beta.32) but declares Next 16 + React 19 support. Pin the exact version. |
| Prisma | npm `latest` tag currently points to **8.0.0-rc**; pin **7.10.x** with `@prisma/adapter-neon@7.10.x` and use `prisma.config.ts`. |
| Framer Motion | Now published as `motion` (`import { motion } from "motion/react"`). |
| Tailwind v4 | CSS-first config (`@theme`); shadcn/ui CLI 4.x supports it. |
| `@types/node` | Scaffold has `^20`; bump to `^22` to match the runtime. |
| Node | Pin 22 LTS via `engines` + `.node-version` for Render. |
