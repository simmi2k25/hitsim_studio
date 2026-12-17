# Hitsim Studio — Product Requirements Document

Version 1.0 · 17 Dec 2026 · Owner: Hitsim Studio founder

## 1. Summary
Hitsim Studio lets couples and families create a beautiful digital wedding invitation and wedding website without design or coding skills. They choose a template, fill in structured sections (couple, families, events, venue, gallery), preview on phone and desktop, buy a package, publish one shareable link and collect RSVPs for each function. The owner runs templates, orders, customers and content from an admin console.

**Market:** India-first (INR, multi-function weddings, Hindi/regional blessing lines), mobile-first, globally shareable.

## 2. Goals and non-goals

### Goals
1. A sellable MVP with a small set of excellent templates (7 categories, at least 1 polished template per category at launch).
2. A guided editor that a non-technical customer can finish in one sitting.
3. Reliable publishing, RSVP and verified payments.
4. Portfolio-grade engineering: auth, RBAC, data modelling, payments, media, tests, deployment.

### Non-goals for MVP
Freeform drag-and-drop canvas · custom domains · collaborator access · planner workspaces · bulk SMS/WhatsApp automation · native apps · template creator marketplace.

## 3. Personas and roles

| Persona | Role | Can do |
|---|---|---|
| Visitor | (none) | Browse home, explore, template detail, live previews, pricing, FAQ |
| Couple / family member | `CUSTOMER` | Own weddings, invitations, guests, media, orders |
| Guest | (none, token or public page) | View a published invitation, RSVP per event |
| Operator | `ADMIN` | Manage templates, users (non-admin), orders, refunds, coupons, content |
| Founder | `SUPER_ADMIN` | Everything + admin role management, platform settings, audit log |

## 4. Key journeys

**Visitor → customer**
Home → Explore (filter by category, style, price, free/premium) → Template detail (gallery, sections, mobile/desktop live preview, price) → **"Use this design"** → sign up / sign in (returns to the same design) → new wedding project created with that template.

**Customer**
Create wedding (names, date, city) → editor: sections, events, families, photos/video, theme colours → autosave → preview (phone/desktop) → choose package → pay (Razorpay) → publish (choose slug, checklist) → share (copy link, WhatsApp, QR) → watch RSVPs → export CSV.

**Guest**
Open link → see cover, couple, family, schedule, venue (map link) → RSVP for each invited event (attending / not attending, party size, note) → confirmation. No account needed.

**Admin**
Dashboard KPIs → templates (create, version, upload previews, set price, activate) → orders (view, refund) → users (view, suspend, role change by super admin) → coupons → audit log.

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Register, sign in (email/password, Google), sign out, verify email, reset password | Must |
| FR-02 | Templates browsable and previewable **without an account** | Must |
| FR-03 | Explore filters: category, style tag, price band, free/premium, text search; paginated | Must |
| FR-04 | Template detail: preview images, description, included sections, price, tier, mobile + desktop preview | Must |
| FR-05 | Customer creates, renames, archives and deletes multiple wedding projects | Must |
| FR-06 | One invitation per wedding, created from a template version | Must |
| FR-07 | Configurable sections: COVER, COUPLE, FAMILY, STORY, EVENT_LIST, VENUE, GALLERY, VIDEO, COUNTDOWN, RSVP, CONTACT, FOOTER — reorder, show/hide, edit | Must |
| FR-08 | Bride, groom and family details (both sides, optional parents/grandparents) | Must |
| FR-09 | Multiple events per wedding (haldi, mehendi, sangeet, wedding, reception…) with time, timezone, venue, dress code, map link | Must |
| FR-10 | Live preview with phone/desktop toggle while editing | Must |
| FR-11 | Autosave (debounced) with Saving / Saved / Offline / Error state; local draft recovery after failure; version snapshots | Must |
| FR-12 | Publish / unpublish with unique slug and publish checklist; unpublish keeps the draft | Must |
| FR-13 | Public wedding page at `/wedding/[slug]` with SEO + social preview; drafts never public or indexed | Must |
| FR-14 | Guest list CRUD, groups, per-event invitations, CSV import (row-level errors) and export | Must |
| FR-15 | RSVP per event, rate-limited, token-scoped for personal links; open RSVP option for public page | Must |
| FR-16 | RSVP analytics: totals per event, attending/declined/pending, headcount, views over time | Must |
| FR-17 | Image and video uploads (signed, size/type limited per package), reorder, alt text | Must |
| FR-18 | Packages and template entitlements; premium features locked until verified payment | Must |
| FR-19 | Razorpay order created server-side, signature verified server-side, idempotent webhooks | Must |
| FR-20 | Coupons (percent/flat, validity window, usage limits) | Should |
| FR-21 | Order history and receipts (email + dashboard) | Must |
| FR-22 | Transactional emails: verify, reset, receipt, published, RSVP received | Must |
| FR-23 | In-app notifications (RSVP received, order paid) | Should |
| FR-24 | Admin: users, templates & versions, orders & refunds, coupons, site content (FAQ, testimonials) | Must |
| FR-25 | Audit log for admin and payment-sensitive actions | Must |
| FR-26 | QR code for the invitation link | Should |
| FR-27 | Background music (off by default, user-initiated) | Could |
| FR-28 | Custom domains, collaborators, planner workspace | Later |

## 6. Non-functional requirements
- **Performance:** public invitation LCP < 2.5 s on 4G mid-range Android; images via Cloudinary transformations; editor code never shipped to public pages.
- **Accessibility:** WCAG 2.2 AA — semantic headings, labels, keyboard access, visible focus, 4.5:1 text contrast, no status by colour alone.
- **Security:** server-side authorization on every operation, Zod validation, signed uploads, rate limits, CSRF protection (Auth.js + same-origin server actions), secrets server-only.
- **Privacy:** guest contact details never public; analytics aggregated; privacy notice, retention policy, export/deletion on request.
- **Reliability:** webhook processing idempotent and retry-safe; publish is atomic.
- **SEO:** metadata + Open Graph on marketing and published pages; `noindex` on drafts, dashboard, editor, admin.

## 7. Packages (planning hypotheses — validate with customers)

| Package | Price | Entitlements (draft) |
|---|---|---|
| Free preview | ₹0 | Edit and preview any template; cannot publish premium templates |
| Essential | ₹499 | 1 wedding, free templates, core sections, publish, 100 guests, 20 photos |
| Classic | ₹999 | Premium templates, multi-event RSVP, gallery 60 photos, 300 guests |
| Signature | ₹1,999 | Guest CSV import/export, analytics, 1 video (≤100 MB), 800 guests |
| Luxury | ₹3,499 | All templates, advanced styling, 3 videos, unlimited guests, priority support |

Prices include/exclude GST — **decision pending** (see PROJECT.md §7).

## 8. Success metrics
Template view → signup · signup → first wedding · draft → publish completion and median time · paid conversion and AOV · invitation views and RSVP completion rate · webhook success rate · tickets per paid order.

## 9. MVP acceptance checklist
- [ ] At least 7 polished templates (one per category) render correctly on 360 px, 768 px and 1440 px widths.
- [ ] Visitor can browse and preview templates without signing in; "Use this design" requires sign-in and returns to the design.
- [ ] Customer creates a wedding, edits required sections and events; autosave and recovery work.
- [ ] Publish exposes only published content; unpublish hides it; drafts are never reachable.
- [ ] Guest RSVPs per event without an account; owner sees per-event totals and exports CSV.
- [ ] Paid entitlement is granted only after a verified payment; replayed webhooks do not duplicate anything.
- [ ] Admin manages templates, orders, users and coupons; actions are audited.
- [ ] Customer A cannot read or modify Customer B's data (automated tests).
- [ ] Terms, privacy and refund policy visible before checkout.
