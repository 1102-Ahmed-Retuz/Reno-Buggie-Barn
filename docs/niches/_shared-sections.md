# Shared sections (the fixed ~90%)

Every trade site — regardless of niche — ships these sections. They are not
flags; they're always on. What varies per niche is covered in the per-niche
briefs and `src/config/niches.ts`.

- **Hero with phone number + CTA.** The phone number must be visible and
  tappable (`tel:` link) in the first viewport, alongside a secondary "Get a
  Free Quote" CTA anchored to the quote form.
- **Services grid.** 4-8 services pulled from `content.json.services`, each
  with a short description and an icon.
- **Trust badges.** Licensed/insured/bonded status (wording driven by the
  niche's `trustBadges` flag) plus the license number.
- **Testimonials.** Real reviews from `content.json.reviews` — never
  fabricated placeholder quotes on a shipped client site.
- **Service-area info.** Either a list/map of areas served (`serviceAreaMap`
  flag, most niches) or hours/location emphasis instead (auto-repair, where
  customers come to a fixed shop rather than a service radius).
- **Sticky mobile call bar.** Fixed-bottom, mobile-only, two actions: Call Now
  and Get a Quote. Implemented once in `src/components/widgets/StickyMobileCallBar.astro`
  and mounted in `PageLayout.astro` — don't reimplement per page.
- **Footer with license info.** Business address, license number, and
  secondary nav (terms/privacy) — see `src/components/widgets/Footer.astro`.
- **Quote form.** Netlify-backed, server-rendered (never a hydrated island —
  see `CLAUDE.md`).

Everything else — emergency banner, booking widget, process steps,
maintenance plans, seasonal specials, coupons, brand logos, financing,
residential/commercial split, gallery framing — is a per-niche flag in
`src/config/niches.ts`, overridable per client via `content.json`'s
`sectionOverrides`.
