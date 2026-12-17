# Hitsim Studio — Database Relationship Plan

Neon PostgreSQL · Prisma 7.10 · all money in **integer paise** · all timestamps `timestamptz` (UTC) with an IANA timezone stored where wall-clock time matters.

This is the reviewed plan. The real `prisma/schema.prisma` is created in Phase 2 (auth models) and extended phase by phase through migrations — never with `db push` against production.

## 1. Entity relationship diagram

```mermaid
erDiagram
  User ||--o{ Account : "OAuth identities"
  User ||--o{ Session : ""
  User ||--o{ Wedding : owns
  User ||--o{ Order : places
  User ||--o{ Notification : receives
  User ||--o{ AuditLog : "acts in"
  Template ||--o{ TemplateVersion : versions
  Wedding ||--o| Invitation : "has one"
  TemplateVersion ||--o{ Invitation : renders
  Invitation ||--o{ InvitationSection : sections
  Invitation ||--o{ InvitationSnapshot : history
  Wedding ||--o{ WeddingEvent : functions
  Wedding ||--o{ Guest : invites
  Guest ||--o{ GuestEventInvite : ""
  WeddingEvent ||--o{ GuestEventInvite : ""
  GuestEventInvite ||--o| RSVP : "answered by"
  Wedding ||--o{ Media : uploads
  Wedding ||--o{ Entitlement : unlocks
  Package ||--o{ Entitlement : grants
  Order ||--o{ OrderItem : lines
  Order ||--o{ Payment : attempts
  Order ||--o{ Entitlement : grants
  Coupon ||--o{ Order : discounts
  Wedding ||--o{ Order : "paid for"
```

## 2. Model plan

Models requested in the brief are marked ●; additions needed for correctness are marked ＋ with the reason.

| Model | Key fields | Relations & rules |
|---|---|---|
| ● **User** | id, name, email (unique, lower-cased), emailVerified, passwordHash?, image?, role (CUSTOMER/ADMIN/SUPER_ADMIN), status (ACTIVE/SUSPENDED), sessionVersion, timestamps, deletedAt? | Owns weddings, orders. Soft delete (orders must remain for tax records). |
| ● **Account** | Auth.js OAuth fields; unique (provider, providerAccountId) | Cascade on user delete. |
| ● **Session** | sessionToken unique, expires | Required by the adapter; JWT strategy means it stays mostly empty. Cascade. |
| ＋ VerificationToken | identifier, tokenHash unique, expires | Email verification (Auth.js shape). |
| ＋ PasswordResetToken | userId, tokenHash unique, expires, usedAt? | Single-use password resets. |
| ● **Wedding** | ownerId, title, partnerOne/partnerTwo (bride/groom names, display order free), weddingDate?, city?, timezone (default Asia/Kolkata), status (ACTIVE/ARCHIVED), slug (unique, nullable until publish), rsvpMode (INVITE_ONLY/OPEN), timestamps, deletedAt? | One owner. Index (ownerId, status). |
| ● **Template** | slug unique, name, category (enum of 7), tags[], description, pricePaise, tier (FREE/PREMIUM), isActive, sortOrder, previewImages (JSON array of Cloudinary ids), currentVersionId? | Public read when active. |
| ＋ TemplateVersion | templateId, version (int), definition (JSON, Zod-validated), changelog, createdAt; unique (templateId, version) | Invitations pin a version so template updates never break published sites. Restrict delete if used. |
| ● **Invitation** | weddingId **unique**, templateVersionId, status (DRAFT/PUBLISHED/UNPUBLISHED), theme (JSON), revision (int), publishedContent (JSON snapshot)?, publishedAt?, viewCount | Exactly one per wedding. Cascade with wedding. |
| ● **InvitationSection** | invitationId, type (enum), content (JSON, schema per type + schemaVersion), sortOrder, isVisible; unique (invitationId, type, instanceKey) | Draft content lives here. Cascade. |
| ＋ InvitationSnapshot | invitationId, revision, content (JSON), reason (AUTOSAVE/PUBLISH/MANUAL), createdAt | Version history and recovery; keep last 20. |
| ● **WeddingEvent** | weddingId, name, type (HALDI/MEHENDI/SANGEET/WEDDING/RECEPTION/OTHER), startsAt, endsAt?, timezone, venueName, address, mapUrl?, lat?/lng?, dressCode?, notes?, sortOrder, isPrivateAddress | Relational (not JSON) because RSVPs reference it. Index (weddingId, startsAt). |
| ● **Guest** | weddingId, name, email?, phone? (E.164), groupName?, side (BRIDE/GROOM/BOTH)?, maxPartySize, source (MANUAL/CSV/PUBLIC_FORM), notes?, timestamps | Never exposed publicly. Index (weddingId, name). |
| ＋ GuestEventInvite | guestId, eventId, rsvpToken (unique, random 32 bytes), status (PENDING/ATTENDING/DECLINED); unique (guestId, eventId) | A guest can accept one function and decline another. |
| ● **RSVP** | guestEventInviteId **unique**, response (ATTENDING/DECLINED), partySize, message?, dietary?, respondedAt, ipHash | Latest answer per invite (upsert); history in AuditLog if needed. |
| ● **Media** | weddingId, uploaderId, provider (CLOUDINARY), publicId unique, url, kind (IMAGE/VIDEO), mimeType, bytes, width?, height?, durationSec?, altText?, sortOrder, timestamps | Cascade with wedding (and delete from Cloudinary via job). |
| ＋ Package | code unique (ESSENTIAL/CLASSIC/SIGNATURE/LUXURY), name, pricePaise, limits (JSON: guests, photos, videos, videoBytes, premiumTemplates), isActive | Prices live in the DB, never in client code. |
| ＋ Entitlement | weddingId, packageId?, templateId?, orderId, grantedAt, expiresAt?, revokedAt?; unique (orderId, packageId, templateId) | What a wedding may use. Granted only inside payment finalization. |
| ● **Order** | userId, weddingId, status (PENDING/PAID/FAILED/REFUNDED/PARTIALLY_REFUNDED/CANCELLED), subtotalPaise, discountPaise, taxPaise, totalPaise, currency (INR), couponId?, idempotencyKey unique, razorpayOrderId unique?, timestamps | Restrict delete (financial record). Index (userId, createdAt), (status). |
| ● **OrderItem** | orderId, kind (PACKAGE/TEMPLATE/SERVICE), referenceId, nameSnapshot, unitPricePaise, quantity | Snapshot so later price changes don't rewrite history. |
| ● **Payment** | orderId, provider (RAZORPAY), providerPaymentId unique?, providerOrderId, amountPaise, status (CREATED/AUTHORIZED/CAPTURED/FAILED/REFUNDED), method?, errorCode?, verifiedAt?, raw (JSON, minimal), timestamps | Multiple attempts per order allowed. |
| ＋ WebhookEvent | provider, eventId unique, type, payloadHash, status (RECEIVED/PROCESSED/FAILED/IGNORED), error?, receivedAt, processedAt? | Idempotency: insert first; unique conflict = already handled. |
| ● **Coupon** | code unique (upper-cased), kind (PERCENT/FLAT), value, maxDiscountPaise?, startsAt, endsAt?, usageLimit?, usedCount, perUserLimit, isActive | usedCount incremented in the payment transaction. |
| ● **Notification** | userId, type, title, body, link?, readAt?, createdAt | Index (userId, readAt). Cascade. |
| ● **AuditLog** | actorId?, action, targetType, targetId, metadata (JSON, no secrets/PII beyond ids), ip?, createdAt | Append-only. actor set null on user delete. Index (targetType, targetId), (createdAt). |
| ＋ RateLimit | key, windowStart, count; unique (key, windowStart) | Postgres-backed rate limiting (no Redis at MVP). |
| ＋ InvitationViewDaily | invitationId, day (date), views; unique (invitationId, day) | Aggregated analytics without tracking individual guests. |
| ＋ SiteContent | key unique, value (JSON) | Admin-editable FAQ, testimonials (with permission), banners. |

## 3. Deletion and cascade rules
- **User delete** → soft delete (`deletedAt`, anonymise email/name). Weddings archived; orders/payments **retained** (financial records).
- **Wedding delete** (owner) → allowed only if no PAID order; otherwise archive. Hard delete cascades to Invitation, Sections, Snapshots, Events, Guests, GuestEventInvites, RSVPs, Media, Entitlements.
- **Template / TemplateVersion** → `Restrict` while referenced; deactivate instead.
- **Order, OrderItem, Payment, WebhookEvent, AuditLog** → never cascaded from customer actions.

## 4. Indexes and constraints (beyond PK/FK)
Unique: `User.email`, `Wedding.slug`, `Template.slug`, `(TemplateVersion.templateId, version)`, `Invitation.weddingId`, `GuestEventInvite.rsvpToken`, `(guestId, eventId)`, `RSVP.guestEventInviteId`, `Media.publicId`, `Order.idempotencyKey`, `Order.razorpayOrderId`, `Payment.providerPaymentId`, `WebhookEvent.eventId`, `Coupon.code`, `Package.code`.
Indexes: every FK; `Wedding(ownerId,status)`, `WeddingEvent(weddingId,startsAt)`, `Guest(weddingId)`, `Order(userId,createdAt)`, `Order(status)`, `Template(category,isActive,sortOrder)`, `Notification(userId,readAt)`, `AuditLog(createdAt)`.
Checks (via migration SQL): money columns `>= 0`, `RSVP.partySize BETWEEN 0 AND 20`, `Coupon.value > 0`.

## 5. JSON columns and validation
JSON is used only for flexible, template-specific content: `TemplateVersion.definition`, `Invitation.theme`, `Invitation.publishedContent`, `InvitationSection.content`, `Package.limits`. Every JSON value is parsed with a Zod schema (`src/lib/validation/*`) on write **and** read, and carries a `schemaVersion` for migrations. Anything that is queried, counted or paid for (events, guests, RSVPs, orders) is relational.

## 6. Transactions
- `finalizePayment`: Payment → Order PAID → Coupon usedCount → Entitlement grant → AuditLog → Notification (one `$transaction`, Serializable).
- `publishInvitation`: checklist → slug claim → publishedContent copy → status → snapshot → AuditLog.
- `submitRsvp`: lock invite row → upsert RSVP → update invite status.
- `importGuests`: all valid rows in one transaction; invalid rows reported, nothing partial.

## 7. Draft schema excerpt (core relations)

```prisma
enum Role { CUSTOMER ADMIN SUPER_ADMIN }
enum InvitationStatus { DRAFT PUBLISHED UNPUBLISHED }
enum RsvpResponse { ATTENDING DECLINED }
enum OrderStatus { PENDING PAID FAILED REFUNDED PARTIALLY_REFUNDED CANCELLED }

model User {
  id             String    @id @default(cuid())
  email          String    @unique
  name           String?
  passwordHash   String?
  emailVerified  DateTime?
  role           Role      @default(CUSTOMER)
  sessionVersion Int       @default(0)
  weddings       Wedding[]
  orders         Order[]
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
  deletedAt      DateTime?
}

model Wedding {
  id         String         @id @default(cuid())
  ownerId    String
  owner      User           @relation(fields: [ownerId], references: [id], onDelete: Restrict)
  title      String
  slug       String?        @unique
  timezone   String         @default("Asia/Kolkata")
  invitation Invitation?
  events     WeddingEvent[]
  guests     Guest[]
  media      Media[]
  orders     Order[]
  createdAt  DateTime       @default(now())
  updatedAt  DateTime       @updatedAt
  @@index([ownerId])
}

model Invitation {
  id                String              @id @default(cuid())
  weddingId         String              @unique
  wedding           Wedding             @relation(fields: [weddingId], references: [id], onDelete: Cascade)
  templateVersionId String
  templateVersion   TemplateVersion     @relation(fields: [templateVersionId], references: [id], onDelete: Restrict)
  status            InvitationStatus    @default(DRAFT)
  revision          Int                 @default(0)
  theme             Json
  publishedContent  Json?
  publishedAt       DateTime?
  sections          InvitationSection[]
}

model GuestEventInvite {
  id        String       @id @default(cuid())
  guestId   String
  eventId   String
  guest     Guest        @relation(fields: [guestId], references: [id], onDelete: Cascade)
  event     WeddingEvent @relation(fields: [eventId], references: [id], onDelete: Cascade)
  rsvpToken String       @unique
  rsvp      RSVP?
  @@unique([guestId, eventId])
  @@index([eventId])
}

model WebhookEvent {
  id          String   @id @default(cuid())
  provider    String
  eventId     String   @unique
  type        String
  payloadHash String
  status      String
  receivedAt  DateTime @default(now())
  processedAt DateTime?
}
```

## 8. Seed data (development only)
`prisma/seed.ts` creates: 1 SUPER_ADMIN, 1 ADMIN, 2 customers (so IDOR tests have two owners), 7+ templates with versions, 4 packages, 2 coupons, one wedding with 5 events (Haldi, Mehendi, Sangeet, Wedding, Reception), 40 guests across groups with mixed RSVP states, and sample media references. Seed content is realistic but fictional and never runs in production.
