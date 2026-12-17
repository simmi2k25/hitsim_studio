# Asset register — Hitsim Studio

Every visual asset that ships must be listed here with its source and licence. If it's not listed, it doesn't ship.

## Shipped today (Phase 1)

| Asset | Where | Source | Licence |
|---|---|---|---|
| Template artwork (8 designs: arches, florals, marigolds, seaside, art-deco, chhatri, etc.) | `src/features/invitation-renderer/art.tsx` | Original, code-drawn SVG made for this project, plus the Pixabay elements in the register below | Owned by the project / Pixabay Content License |
| Tradition collection artwork (Kumkum Patrika, Noor Nikah, Phulkari, Kanjivaram, Chapel Vows, Taaron Ki Raat) | `src/features/invitation-renderer/art-traditions.tsx` | Original, code-drawn SVG made for this project. invifest.com was a mood reference only — no artwork, layouts or text taken | Owned by the project |
| Inter, Cormorant Garamond, Playfair Display, Great Vibes | `next/font/google` (self-hosted at build) | Google Fonts | SIL Open Font Licence 1.1 |
| Icons | `lucide-react` | Lucide | ISC |

Eight Pixabay illustrations ship as layers inside the card artwork (see the register). The reference images shared during planning are style references only and are **not** in the repository.

## Policy for stock assets (Pixabay, Vecteezy, Pngtree)

These are welcome sources for template backgrounds and ornaments, with care:

1. **Check the licence per file, not per site.**
   - Pixabay: the Content Licence allows commercial use without attribution, but not reselling unaltered copies as stock or templates.
   - Vecteezy: **do not use.** Its licence (checked 18 Dec 2026) forbids redistributing content "in a tool or template", even for free and on Pro plans — which is what Hitsim sells.
   - Pngtree: **not cleared.** Its licence page sits behind a human check; reviews say free files need attribution and paid tiers differ. Only use it after reading the licence for the exact plan held.
2. **Invitation templates are a "resold product".** For any template we charge for, prefer assets whose licence clearly allows use in products for sale (an "extended" or "merchandise" licence where offered), or change the asset substantially.
3. **Record each asset here before merging:** file path, source URL, author, licence name, licence tier, download date, and the attribution text if required.
4. **Never ship:** watermarked previews, AI-generated images whose terms forbid commercial use, logos or brand marks, recognisable people without a model release, or artwork copied from other invitation products.
5. **Store originals in Cloudinary** (from Phase 4) with the licence details in the asset's context metadata, and keep a copy of the licence certificate or receipt in the team drive.

## Register (add rows as assets arrive)

All rows: Pixabay Content License (free tier) — commercial use allowed, no attribution required, not to be sold or passed on in unaltered form. Downloaded 18 Dec 2026. Originals are kept out of the public site in `assets/stock-originals/`; only the cropped, resized and recoloured versions in `public/art/` are served, always combined into a design.

| Shipped file (`public/art/`) | Used in | Changes made | Source | Author |
|---|---|---|---|---|
| `blush-branch.webp` | Blush Blossom (top-left, and rotated bottom-right) | Trimmed, resized, rotated | [Cherry blossom branch #5781475](https://pixabay.com/vectors/cherry-blossom-flowers-branch-bloom-5781475/) | thaily |
| `seaside-roses.webp` | Seaside Vows (arch corners, posts) | Rose cluster cropped from the wreath, resized, mirrored | [Watercolour flowers frame #4610095](https://pixabay.com/illustrations/watercolour-flowers-frame-4610095/) | LucianaPappDesign |
| `seaside-roses-tall.webp` | Seaside Vows (bottom corners) | Rose spray cropped from the frame, resized, mirrored | [Watercolour flower frame #4555192](https://pixabay.com/illustrations/frame-watercolor-flower-watercolor-4555192/) | LucianaPappDesign |
| `chhatri.webp` | Storybook Chhatri (pavilion) | Trimmed, resized | [Mughal chhatri #4191535](https://pixabay.com/vectors/graphic-chhatri-mughal-4191535/) | BilliTheCat |
| `diya.webp` | Marigold Mandap (two diyas) | Resized, recoloured to the design's gold | [Diya line art #7333876](https://pixabay.com/vectors/diya-diwali-indian-culture-7333876/) | joypic22 |
| `pastel-shapes.webp` | Pastel Geometry (background) | Resized, faded behind an arch panel | [Pastel organic shapes #10618770](https://pixabay.com/vectors/abstract-pastel-organic-shape-line-10618770/) | yayangart |
| `deco-frame.webp` | Noir Gilded (top and bottom frame) | Recoloured gold, split into top and bottom halves | [Art-deco frame #7073583](https://pixabay.com/illustrations/frame-art-deco-deco-border-style-7073583/) | flutie8211 |
| `deco-fans.webp` | Noir Gilded (faint background texture) | Background removed, lines recoloured gold, tiled at 7% opacity | [Art-deco fan pattern #8772616](https://pixabay.com/illustrations/art-deco-geometric-pattern-design-8772616/) | daunbaru27 |

Downloaded but **not used**: [Cherry blossom sprigs #7075450](https://pixabay.com/vectors/flowers-cherry-blossom-sakura-7075450/) by dandelion_tea — it has a solid dark background that doesn't sit on the blush card. Kept in `assets/stock-originals/` only.
