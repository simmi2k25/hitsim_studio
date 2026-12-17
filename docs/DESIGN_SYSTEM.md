# Hitsim Studio — Design System

## 1. Principle: three visual modes, one brand
The marketing site, the customer dashboard and the invitation pages must **not** look identical.

| Mode | Where | Feeling | How |
|---|---|---|---|
| **Editorial** | `(marketing)`, auth pages | Emotional, romantic, magazine-like | Large Cormorant headings, generous whitespace, full-bleed invitation imagery, soft blush/cream bands, slow fade-in motion, Playfair italic accents |
| **Product** | `(app)` dashboard, editor, admin | Functional, clean, minimal SaaS | Inter everywhere except page titles, white cards on ivory, 1px borders, dense tables, sage/rose used only for status and primary actions, no decorative art |
| **Expressive** | `/wedding/[slug]`, previews | Customisable, per-template identity | Template theme tokens override brand tokens; template fonts and art; brand appears only in a small footer credit |

## 2. Colour tokens

| Token | Hex | Use |
|---|---|---|
| `ivory` (bg) | `#FAF8F4` | Page background, marketing canvas |
| `cream` | `#F1E9DF` | Section bands, soft panels |
| `surface` | `#FFFFFF` | Cards, inputs, dashboard panels |
| `rose` (primary) | `#C99B9A` | Accents, selected states, decorative dividers |
| `rose-dark` | `#9E6664` | **Primary buttons and links** (AA with white), hover |
| `sage` (secondary) | `#A7B29C` | Secondary accents, "attending" status backgrounds |
| `blush` | `#EAD4D0` | Highlights, hover fills, badges |
| `charcoal` (text) | `#34312F` | Headings and body text |
| `muted` | `#756D68` | Helper text, captions |
| `line` | `#E5DED6` | Borders, dividers |

Status colours (product mode): success `#4F7A55` on `#E6EEE2`, warning `#8A6420` on `#F6EAD2`, danger `#9B3B3B` on `#F6DEDC`, info `#3F5F7A` on `#E1EAF1`. Always pair colour with an icon or text label.

**Contrast rules:** `rose` and `sage` are not text colours on ivory (below 4.5:1). Use `charcoal` / `muted` for text and `rose-dark` for links and button fills.

## 3. Typography

| Role | Font | Sizes (mobile → desktop) |
|---|---|---|
| Display / headings | Cormorant Garamond 500–600 | H1 40→64 px, H2 32→44, H3 24→30 |
| Accent headings | Playfair Display italic | Pull-quotes, eyebrow phrases — sparingly |
| Body / UI | Inter 400–600 | 16 px body (15 in tables), 14 labels, 12 captions |
| Script | Great Vibes (OFL) | Names and the "&" inside invitations only |

Line-height 1.15 for display, 1.6 for body. Eyebrow labels: Inter 12 px, uppercase, letter-spacing 0.18em. Fonts are self-hosted through `next/font` (no runtime Google requests).

## 4. Spacing, radius, elevation
- 4 px base scale; marketing sections `py-20 md:py-28`; dashboard `p-6` cards with `gap-6`.
- Content max width 1200 px; reading width 680 px.
- Radius: cards 16 px, controls 10 px, pills 999 px.
- Shadows: marketing images `0 30px 60px -30px rgb(52 49 47 / .35)`; dashboard cards use border only, popovers `shadow-lg`.

## 5. Components (shadcn/ui, brand-themed)
Button (primary / secondary / ghost / destructive; sm / md / lg) · Input, Textarea, Select, Checkbox, Switch, RadioGroup with visible labels and error text · Card · Badge (status) · Tabs · Dialog / Sheet (mobile editor panels) · DropdownMenu · Toast (sonner) · Table with pagination · Skeleton · EmptyState (icon, one sentence, one CTA) · ErrorState (message + Retry + support link) · SaveStatus chip · DeviceToggle (phone/desktop) · StatCard · Chart wrappers (Recharts, brand palette).

Icons: Lucide, 1.5 px stroke, 16/20/24 px.

## 6. Layout patterns
- **Marketing:** sticky translucent header (Explore · How It Works · Pricing · FAQ · Sign In · Create Invitation), editorial hero with phone-frame invitation, curated template rail, 3-step "Choose → Personalise → Share", benefits grid, testimonials (real, with permission; labelled "sample" in development), pricing teaser, footer.
- **Dashboard:** left sidebar (My Weddings, Guests & RSVP, Orders, Settings) collapsing to a bottom nav on mobile; top bar with wedding switcher and account menu; page title in Cormorant, everything else Inter.
- **Editor:** top bar (back, title, SaveStatus, Preview, Publish) · left section list (drag to reorder, eye to hide) · centre live preview with DeviceToggle · right settings panel. Mobile: preview full-screen with a bottom sheet for sections.
- **Admin:** same product mode with a distinct charcoal sidebar so admins always know they are in admin.

## 7. Invitation template tokens
Each template version defines: `ink`, `accent`, `soft`, `page`, `pageAlt`, `nameFont` (display / script / editorial), text zones (% of a 9:16 card), allowed sections and decorative art. Customers may change accent colour and font pairing within limits defined by the template, so every result still looks designed.

## 8. Motion
`motion` library: 200–700 ms ease-out fades and rises on marketing; 150 ms transitions in product UI; envelope/curtain reveal on invitations is optional and skippable. All motion disabled under `prefers-reduced-motion`. No autoplay audio.

## 9. Imagery and assets
- Original code-drawn art for launch templates (no licence risk).
- Stock from Pixabay (no attribution needed), Vecteezy or Pngtree (attribution or paid licence) — every file recorded in `ASSETS.md`.
- Consistent 9:16 preview ratio for invitation cards, 4:5 for gallery thumbs, 16:9 for desktop previews.
- Never use real couple photos or testimonials without written permission.

## 10. Accessibility checklist
Semantic landmarks and one H1 per page · skip link · visible focus ring (`rose-dark`, 2 px) · 44×44 px touch targets · labels and `aria-describedby` errors on all inputs · keyboard-operable editor (reorder via buttons as well as drag) · alt text required for meaningful images · charts have a table/text alternative.
