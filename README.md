# Sunrise Imports & Exports

Static production website for **Sunrise Imports & Exports** (Surat, Gujarat) — redesigned with a clean, bright forest-green & gold aesthetic, responsive layouts, interactive product filters, FAQ accordion, WhatsApp-integrated RFQ form, and modular CSS/JS.

## Structure

- `index.html` — Main landing page with Hero switcher, marquee ribbon, About, filterable Catalog, Stats band, Quality, 4-Step timeline, RFQ form, FAQ, and rounded-top Footer arch.
- `assets/`
  - `modern.css` — Core design tokens, layout grids, header, hero, cards, forms, and footer.
  - `modern-shapes.css` — Sculpted geometry, animations, equal-height alignment, and responsive polish.
  - `modern-bg.css` — Feathered circular corner vignettes, dot-grids, and ambient dark-band orbs.
  - `modern-inner.css` — Inner page hero, content card, gallery, and sticky sidebar layout.
  - `modern.js` — Interactive filters, hero switcher, FAQ accordion, RFQ WhatsApp integration, scroll progress, and client-side inspect deterrence.
- `contact/`, `about-us/`, `our-products/`, `service/`, etc. — 56 inner pages sharing the unified design system.
- `wp-content/uploads/` — Pruned to contain **only** the images actively used by the website.

## Local Preview & Deploy

```powershell
# Local preview
python -m http.server 8000

# Deploy to Vercel production
vercel --prod
```
