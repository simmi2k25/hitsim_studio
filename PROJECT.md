# Hitsim Studio — Project Guide

> Premium, India-first digital wedding invitation and wedding-website SaaS.
> **Brand promise:** Every love story deserves a beautiful invitation.

This is the living source of truth for the codebase. Update it whenever a decision, command or phase changes.

| Document | Purpose |
|---|---|
| [PROJECT.md](PROJECT.md) | Status, conventions, commands, decisions (this file) |
| [docs/PRD.md](docs/PRD.md) | Users, journeys, requirements, acceptance criteria |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, boundaries, folder layout, request/payment/media flows, security |
| [docs/DATABASE.md](docs/DATABASE.md) | ERD, relationship plan, draft Prisma schema, indexes, deletion rules |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Tokens, typography, components, the three visual modes |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phases, deliverables, exit criteria, risks |
| [.env.example](.env.example) | Every environment variable, with purpose |

---

## 1. Current status

| Item | State |
|---|---|
| Active phase | **Phase 1b — Customer workspace (preview mode): complete** (next: Phase 2 — Database & identity) |
| Last updated | 18 Dec 2026 |
| Hosting target | Render (web service) + Neon PostgreSQL |
| Repo | github.com/simmi2k25/hitsim_studio (`main`); live at hitsimstudio.onrender.com |

### Design collection (18 Dec 2026)
- 14 designs. Six new ones are made for a tradition or mood: **Kumkum Patrika** (Hindu), **Noor Nikah** (Muslim), **Phulkari** (Sikh), **Kanjivaram** (South Indian), **Chapel Vows** (Christian, free), **Taaron Ki Raat** (sangeet / any ceremony). Artwork is original SVG in `art-traditions.tsx`.
- Every design has a `tradition`; Explore has a **Tradition** filter (`?tradition=`), and search matches tradition names.
- Six of the first eight designs layer in Pixabay elements (see ASSETS.md).

### What Phase 1b delivered (owner asked for the inside screens before database/sign-in)
- **Workspace at `/dashboard`** with a "Preview mode" banner: drafts are saved in this browser only (`localStorage`) until accounts exist.
  - My invitations (loading / empty / grid with live thumbnails + essentials progress).
  - New invitation: pick a design (pre-selected from "Use this design"), names, optional date and city, live preview.
  - Per-invitation tabs: **Overview** (checklist, functions, publishing note, delete with confirm), **Details** (names, bios, wording, date/venue, families, story, contacts; explicit save, unsaved-changes warning), **Events** (add/edit/delete functions, quick add Haldi/Mehendi/Sangeet/Wedding/Reception, sorted by date), **Design** (switch design keeping content, accent colour, show/hide/reorder sections, live invitation/mobile/desktop preview, autosave).
- **Model** `src/features/weddings/model.ts` — Zod schemas + pure functions (create, events, sections, rendering, checklist). Reused unchanged by the database layer in Phase 2.
- **Storage boundary** `repository.ts` (`WeddingRepository` interface + local implementation, validated reads, cross-tab sync) and `use-weddings.ts` hooks. Phase 2 swaps in a server implementation with ownership checks.
- Renderer: sections render in the customer's order; bios, contacts, dress codes; preview-only placeholders; long names auto-shrink to fit the card.
- Sample couple on all designs: **Ras Malai & Dino**.
- Tests: 49 unit, 35 end-to-end (mobile + desktop), including the full create → details → events → design → reload → delete flow.

**To restore the login gate in Phase 2:** change `designStartHref` in `src/lib/routes.ts` back to the `/register?callbackUrl=…` form, guard `/dashboard` in `proxy.ts` + server, and remove the preview banner.

### What Phase 1 delivered
- **Public site (no login needed):** home, `/explore` (search + style/type/price filters in the URL, empty state), `/templates/[slug]` (invitation, mobile-site and desktop-site previews), pricing, how it works, FAQ, about, contact, legal (terms, privacy, refunds — drafts), 404.
- **Login boundary:** "Use this design" sends visitors to `/register?callbackUrl=/dashboard/weddings/new?template=<slug>`. Login/register pages are placeholders until Phase 2; they say so honestly and submit nothing.
- **8 original templates** across all 7 categories: Jharokha Sunset, Marigold Mandap, Blush Blossom (free), Seaside Vows, Ivory Whisper (free), Pastel Geometry, Noir Gilded, Storybook Chhatri.
- **Shared renderer** in `src/features/invitation-renderer/` (`art.tsx`, `invitation-card.tsx`, `wedding-site.tsx`) — the same code will power the editor preview and the live wedding page.
- **Design system:** shadcn/ui (base-nova) themed to the brand tokens in `globals.css`; `Button`/`buttonVariants`; container-query layouts.
- **Pure logic in `src/lib/`:** `templates.ts` (catalogue, sample content, `formatPrice`), `catalog.ts` (Zod-validated filters), `routes.ts` (`designStartHref`, `safeCallbackUrl` open-redirect guard), `packages.ts`, `faq.ts`, `legal.ts`, `site.ts`.
- **Tests:** 26 Vitest unit tests (`tests/unit`), 14 Playwright scenarios run on mobile (Pixel 7) and desktop Chrome (`tests/e2e`).
- `ASSETS.md` asset register and stock-licence policy.

### Known limitations (by design for this phase)
- Template data is static in `lib/templates.ts`; it **moves to the database in Phase 3**.
- With Cache Components, an unknown `/templates/<slug>` streams the not-found page with `noindex` but an HTTP 200 (documented Next.js behaviour). A true 404 status needs a slug check in `proxy.ts`, which is planned for Phase 2/3.
- Support email/WhatsApp come from `NEXT_PUBLIC_SUPPORT_*`; the contact page says "coming soon" until they are set.

---|---|
| Active phase | **Phase 0 — Architecture** (awaiting approval to start Phase 1) |
| Last updated | 18 Dec 2026 |
| Hosting target | Render (web service) + Neon PostgreSQL |
| Repo | Local git repo, one commit (`create-next-app` scaffold); later work not committed yet |

### What already exists in `src/` (early Phase 1 groundwork, kept)
- `app/globals.css` — brand tokens wired into Tailwind v4 `@theme`.
- `app/layout.tsx` — fonts (Cormorant Garamond, Inter, Playfair Display, Great Vibes) and site metadata.
- `app/(marketing)/layout.tsx` — marketing shell with skip link.
- `components/site/*` — logo, header (mobile drawer without JS), footer.
- `components/ui/button.ts` — shared button class helper (shadcn/ui is installed in Phase 1).
- `components/invitation/art.tsx` — six original, code-drawn SVG template artworks (no third-party assets).
- `lib/templates.ts` — static template catalogue + clearly labelled sample content. **Moves to the database in Phase 3.**

No route renders a page yet (`app/page.tsx` was removed). `next build` is expected to fail until Phase 1 adds the home page.

---

## 2. Stack (verified 17 Dec 2026)

| Layer | Choice | Version / note |
|---|---|---|
| Framework | Next.js App Router + TypeScript (strict) | 16.5.3, React 19.3 — Cache Components **on** |
| Styling | Tailwind CSS v4 + shadcn/ui | 4.3 / shadcn CLI 4.x |
| Motion | `motion` (formerly Framer Motion) | 15.x — respect `prefers-reduced-motion` |
| Database | Neon PostgreSQL | pooled + direct URLs |
| ORM | Prisma | **pin 7.10.x** (npm `latest` tag currently points at 8.0 RC) |
| Auth | Auth.js (`next-auth@5` beta) + `@auth/prisma-adapter` | 5.0.0-beta.32 supports Next 16 |
| Validation / forms | Zod 4 + React Hook Form 7 + `@hookform/resolvers` | |
| Payments | Razorpay (`razorpay` Node SDK + Checkout.js) | 2.9.x |
| Media | Cloudinary (signed uploads; images + video) | 2.x |
| Email | Resend + React Email | 6.x |
| Charts | Recharts | 3.x |
| Tests | Vitest + Testing Library + Playwright | |
| Runtime | Node.js 22 LTS (local 22.18) | pin in `package.json#engines` and `.node-version` |

---

## 3. Commands

```bash
npm install            # install
npm run dev            # dev server on http://localhost:3000
npm run lint           # ESLint (next/core-web-vitals + typescript)
npm run typecheck      # tsc --noEmit             
npm test               # Vitest unit + integration
npm run test:e2e       # Playwright               
npm run build          # production build
npx prisma migrate dev # create/apply a migration locally      (Phase 2+)
npx prisma db seed     # realistic development seed data       (Phase 2+)
```

---

## 4. Conventions

- **Server first.** Pages are Server Components; add `"use client"` only for interactive islands.
- **Business logic lives in `src/server/services/*`.** Routes, server actions and components call services; they never call Prisma directly.
- **Every untrusted input is parsed with Zod on the server** — route params, query, body, form data and stored JSON.
- **Authorization is centralized** in `src/server/auth/guards.ts` (`requireUser`, `requireRole`, `requireWeddingOwner`). Every wedding-scoped query filters by owner.
- **Money is integer paise** (`pricePaise`, `totalPaise`). Format only at the edge with `Intl.NumberFormat("en-IN")`.
- **No fake controls.** A visible control either works or is visibly disabled with a reason.
- **States:** every data view has loading, empty, error and success states.
- **Secrets are server-only.** Only `NEXT_PUBLIC_*` values may reach the browser.
- **Dates:** store UTC `timestamptz` plus an IANA timezone per wedding/event (default `Asia/Kolkata`).
- **Naming:** files `kebab-case.tsx`, components `PascalCase`, Prisma models `PascalCase`, enums `SCREAMING_CASE`.
- **Commits:** one working milestone per commit; never commit `.env*` (except `.env.example`).

---

## 5. Decision log

| # | Date | Decision | Why |
|---|---|---|---|
| D1 | 17 Dec 2026 | Product name **Hitsim Studio** (was "Vow & Venue" in the synopsis) | Owner's brand choice |
| D2 | 17 Dec 2026 | Host on **Render**, database on **Neon** | Owner wants a fast, simple path; one Node service |
| D3 | 17 Dec 2026 | Template gallery, template detail and previews are **public**; editor, checkout, dashboard and admin need an account | Lets visitors judge designs before signing up; measures view → signup conversion |
| D4 | 17 Dec 2026 | Auth.js with **JWT session strategy** (Credentials + Google) | Credentials provider requires JWT; revocation handled with `User.sessionVersion` |
| D5 | 17 Dec 2026 | Templates = **versioned definition JSON + a renderer registry** (coded art *or* uploaded background image with text zones) | Lets admin add image-based designs without a deploy, keeps premium coded designs |
| D6 | 17 Dec 2026 | Launch art is **original** (code-drawn SVG) or **licensed stock with a recorded licence** (`ASSETS.md`) | Avoids copyright/takedown risk; Pixabay preferred, Vecteezy/Pngtree need attribution or a paid plan |
| D7 | 17 Dec 2026 | Add `TemplateVersion`, `GuestEventInvite`, `WebhookEvent`, `Package`, `Entitlement` to the requested model list | Needed for versioning, per-event RSVP, webhook idempotency and paid access |
| D8 | 17 Dec 2026 | Rate limiting stored in Postgres (no Redis at MVP) | Single Render instance; one less service |

---

## 6. Asset policy (summary)
Every non-original image, font, icon or audio file is listed in `ASSETS.md` with source URL, licence, attribution text and download date. The reference images shared during planning are **mood references only** and are not shipped.

## 7. Open business decisions (needed before Phase 8)
Hosting validity period after publishing · renewal price · refund policy after publishing · whether template purchases transfer between weddings · guest/storage/video limits per package · GST registration and invoice format.
