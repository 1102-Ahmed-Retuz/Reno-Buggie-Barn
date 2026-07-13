# trade-site-template

Template repo for generating single-niche trade-business marketing sites
(plumbing, HVAC, electrician, auto-repair, general contractor). A new client
site is: `gh repo create --template` this repo, replace `content.json`, run
`claude`.

## Stack

- **Astro v6** (static output) + **Tailwind CSS v4** (CSS-first config in
  `src/assets/styles/tailwind.css`)
- **React** via `@astrojs/react`, used only for isolated interactive islands
- **shadcn/ui** primitives in `src/components/ui/` (installed via
  `npx shadcn@latest add --template astro`, base-ui style, not Radix)
- **react-bits** signature-element candidates in `src/components/react-bits/`
  (installed via `npx jsrepo add <name>` — registry configured in
  `jsrepo.config.ts`)
- **GSAP** for any motion beyond CSS transitions (react-bits components often
  depend on it already)
- **Netlify** for hosting + form handling (`netlify.toml`, no other deploy
  target — see "Netlify Forms" below)

Commands: `npm run dev`, `npm run build`, `npm run check` (astro check +
ESLint + Prettier). Node >= 22.12.

## Source of truth for page structure

**`src/config/niches.ts`** defines the `SectionFlags` for each niche
(plumbing/hvac/electrician/auto-repair/contractor/generic) — which optional
sections a niche shows by default (emergency banner, booking widget, process
steps, maintenance plans, seasonal specials, coupons, brand logos, financing,
residential/commercial split, gallery type, service-area map, trust badges).

`content.json`'s `sectionOverrides` field can override any flag for a specific
client. **Decide page composition by editing flags/overrides, not by manually
adding or removing sections in a page file.** `content.schema.json` is the
contract for `content.json`'s shape.

Read `docs/niches/_shared-sections.md` for the fixed ~90% every site shares
(hero w/ phone CTA, services grid, trust badges, testimonials, service-area
info, sticky mobile call bar, footer w/ license) and `docs/niches/<niche>.md`
for the niche-specific brief (services list, tone/urgency guidance, token
direction, reference links — structure/content reference only, not visual
style to copy).

## Design tokens

`design-system/tokens/{plumbing,hvac,auto-repair}.css` each define
`--aw-color-primary/secondary/accent` and `--aw-font-heading` under
`:root[data-niche="..."]`. `src/layouts/Layout.astro` sets
`data-niche={content.niche}` from `content.json`, which activates the right
token file — shadcn's semantic colors (`--primary`, `--secondary`, `--accent`
in `src/assets/styles/tailwind.css`) are wired to read from these same
`--aw-color-*` variables, so shadcn components inherit niche branding
automatically. Read `design-system/ANTI_PATTERNS.md` before touching color or
layout — it lists banned generic-AI patterns (the cream+terracotta /
near-black+acid-green defaults, centered-hero-plus-3-icon-cards, fake
sequential 01/02/03 markers, unmodified shadcn defaults).

**Before writing component code for a client build, state which niche token
file governs the page and confirm the heading/body font pairing.** Don't
default to Tailwind's stock gray palette or generic sans-serif stack.

## Hydration rule

Use `client:visible` on the **single** interactive island a page needs —
never `client:load`, never hydrate a whole page. Most of a trade site's value
is static content (SEO, load speed); only the one signature element should
ship JS to the client.

## One signature element

Each client site gets exactly one custom interactive/motion element (a
before/after slider, a split-text hero animation, a gallery lightbox — see
`content.json`'s `signatureElementNotes`), not animation sprinkled across
every section. Prefer **react-bits** for this over Aceternity; Aceternity
copy-paste snippets are reserved for the auto-repair dark-mode direction
specifically.

## Netlify Forms

The quote-request form (`src/components/widgets/QuoteForm.astro`) must stay a
**plain server-rendered Astro component, never a hydrated React island**.
Netlify detects forms by scanning the static build HTML at build time — a
form mounted client-side after hydration is invisible to that scanner. Keep
`data-netlify="true"`, the `form-name` hidden input, and the honeypot field
intact if you touch this component.

## Content is data, not copy pasted into components

Components read `content.json` directly (`import content from '.../content.json'`)
for business name, phone, services, reviews, hours, license number, and
service area — see `src/layouts/PageLayout.astro`, `src/navigation.ts`,
`src/components/common/LocalBusinessSchema.astro`. Don't hardcode business
details into a component; add/adjust fields in `content.json` (validated
against `content.schema.json`) instead.
