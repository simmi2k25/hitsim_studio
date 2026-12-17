# Hitsim Studio — Implementation Roadmap

Each phase ends with: format, lint, typecheck, tests and production build passing; PROJECT.md updated; one commit. The next phase starts only after approval.

| Phase | Name | Deliverables | Exit criteria | Needs from owner |
|---|---|---|---|---|
| 0 ✅ | Architecture | PROJECT.md, PRD, architecture, database plan, design system, roadmap, `.env.example` | Owner approves | — |
| 1 ✅ | Foundation & marketing | shadcn/ui setup, tokens, scripts (`typecheck`, `test`, `test:e2e`), Vitest + Playwright config, home, explore (filters), template detail with mobile/desktop live preview, pricing, how-it-works, FAQ, about, contact, legal drafts, 7 launch templates (one per category), `ASSETS.md` | All public routes render on phone/tablet/desktop; Lighthouse a11y ≥ 95; e2e smoke for public pages | Any licensed assets you want used |
| 1b ✅ | Customer workspace (preview mode) | Dashboard, new invitation, details, events, design editor with live previews; drafts in browser storage behind a repository interface | Owner can build a full invitation without an account | — |
| 2 | Database & identity | Prisma 7 + Neon adapter, auth models, Auth.js (email/password + Google), verify email, reset password, `proxy.ts`, guards, roles, seed | Signup/login/recovery tests; dashboard blocked when signed out; role checks tested | Neon connection strings; Google OAuth client; Resend key |
| 3 | Template marketplace | Template + TemplateVersion tables, renderer registry (coded + image), seeded templates, admin template CRUD + preview uploads | Admin creates/activates template; public pages read from DB | Cloudinary account |
| 4 | Wedding core (server) | Wedding CRUD (multiple per customer), couple + families, events CRUD, archive/delete rules, dashboard overview | Owner manages projects; IDOR tests pass | — |
| 5 | Editor (server) | Section editor, reorder/hide, theme controls, live phone/desktop preview, autosave with revision check, local recovery, snapshots | Edits persist and render identically in preview and public renderer | — |
| 6 | Media | Signed Cloudinary uploads (images + video), gallery/video sections, limits per package, alt text | Upload validation + ownership tests pass | — |
| 7 | Publishing | Slug picker, publish checklist, `/wedding/[slug]`, SEO/OG image, unpublish, QR code, share actions, view counts | Published page visible; drafts 404; cache invalidation works | — |
| 8 | Guests & RSVP | Guest CRUD, groups, per-event invites, personal RSVP links, open RSVP, CSV import/export, RSVP analytics (Recharts) | Per-event RSVP works; token can't touch other guests; CSV errors reported per row | — |
| 9 | Commerce | Packages, entitlements, checkout, Razorpay orders, signature verify, webhook with idempotency, coupons, receipts, order history | Verified payment unlocks; failed payment doesn't; replayed webhook is a no-op | Razorpay test keys + webhook secret; pricing/refund decisions |
| 10 | Admin console | KPIs, users (suspend, role change by super admin), orders & refunds, coupons, site content, audit log viewer | All admin routes server-protected and audited | — |
| 11 | Hardening & launch | Security headers/CSP, rate limits review, a11y + performance pass, Sentry, `render.yaml`, migrations on deploy, backups, legal pages final, production smoke tests | Critical test suite green; deployed on Render with live keys after sign-off | Domain, business details, legal review |

## Critical automated tests (accumulated across phases)
1. Customer A cannot read/update Customer B's wedding, guests, media or orders (by changing IDs).
2. Signed-out users cannot reach dashboard, editor or protected APIs.
3. CUSTOMER cannot call admin endpoints; ADMIN cannot change roles.
4. Draft or unpublished invitations return 404 publicly.
5. RSVP token cannot modify another guest's response; rate limit triggers.
6. Replayed webhook does not duplicate payment, order state or entitlement.
7. Failed/unverified payment does not unlock premium features.
8. Autosave conflict (stale revision) is surfaced, and no edits are lost.
9. CSV import rejects malformed rows with row-level errors.
10. Published invitation renders at 360 px, 768 px and 1440 px (Playwright screenshots).

## Risks
| Risk | Mitigation |
|---|---|
| Editor scope creep | Structured sections only; freeform canvas deferred |
| Too few polished templates | 7 strong templates at launch, quality over count |
| Auth.js v5 still beta | Pin version; auth isolated behind `src/server/auth` so it can be swapped |
| Prisma `latest` tag is an 8.0 RC | Pin 7.10.x |
| Render free tier sleeps / Neon autosuspend | Paid Render instance for launch; health check |
| Unlicensed assets | Original art + `ASSETS.md` licence register |
| Payment state mismatch | Idempotent finalize, webhooks, admin reconciliation view |
| Guest privacy leak | Explicit public DTOs + tests |

> **Order change (18 Dec 2026):** at the owner's request the customer screens (originally parts of Phases 4–5) were built first as Phase 1b against browser storage. Phases 4–5 now mean moving that work onto the database with ownership checks, autosave revisions and snapshots.
