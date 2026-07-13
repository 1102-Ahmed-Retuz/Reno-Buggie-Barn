# Trade Business Website Pipeline — Project Brief

## 1. Goal

Build a repeatable pipeline for producing fast, SEO-strong, non-generic-looking marketing websites for local trade businesses (plumbing, auto repair, HVAC — electrician and general contractor as future extensions), sold to businesses that currently have no website or an outdated one. The pipeline must let one person generate a new, visually distinct, on-brand client site in a single sitting, without re-explaining design standards each time.

## 2. Scope

**In scope for v1:**

- A one-time template repo (`trade-site-template`) that every client site is generated from
- A repeatable per-client loop: generate repo → populate content → build with Claude Code → deploy
- Lead sourcing and tracking via a Notion database (Google Places API pull → Notion, columns already defined separately)
- A niche token/design system covering plumbing, auto repair, and HVAC to start
- A static marketing site per client: hero, services, service area, reviews/testimonials, quote/contact form, footer, one niche-specific signature element
- A working lead-capture form wired to a real backend (not a fake UI)

**Out of scope for v1:**

- Client-facing CMS/dashboard for self-editing content
- Multi-language support
- E-commerce or payment processing
- Booking/scheduling systems beyond a simple quote-request form
- Automatic propagation of template improvements to already-built client sites — each client site is a finished, one-time deliverable, not a living shared product

## 3. Tech Stack

**Lead sourcing & CRM**

- Google Places API (Place Details) — business discovery; absent `website` field is the "no site" signal
- Notion — leads database
- Python/Node script — Places → Notion sync

**Website build stack (per client)**

- Astro v6+ (Node.js ≥ 22.12) — zero-JS-by-default framework, islands architecture
- Tailwind CSS v4 — styling layer
- TypeScript — type safety across components and content data
- shadcn/ui — structural primitives, pulled per-component via CLI, never as a full dependency
- react-bits — primary source for each client's signature animated element (MIT + Commons Clause, no mandatory Framer Motion)
- Aceternity UI — secondary, only for niches where a dark/dramatic direction fits (e.g. auto repair)
- AstroWind (stripped down) — base scaffold: layouts, sitemap, image optimization, SEO plumbing

**Agent tooling & guardrails**

- Claude Code CLI — builds inside each client repo
- CLAUDE.md + `.claude/rules/` — persistent project rules
- Anthropic's `frontend-design` skill — primary anti-generic-AI-look guardrail
- MengTo's `gsap` skill (cherry-picked only, not the aesthetic presets) — motion implementation quality
- MengTo's `seo-audit` skill — directly on-pitch given SEO is the core value proposition
- `ANTI_PATTERNS.md`, niche briefs, niche token files — project-specific guardrails

**Forms / lead capture**

- Netlify Forms (if hosting on Netlify, zero config) OR Formgrid (host-agnostic, self-hostable, MIT licensed) — **decision needed before Step 7 below**

**SEO & performance**

- schema.org `LocalBusiness` structured data, filled from each client's content data
- `@astrojs/sitemap` (already in AstroWind)
- Astro Assets / Unpic image optimization (already in AstroWind)
- Google PageSpeed Insights / Lighthouse — the actual audit gate before calling a site done

**Version control & hosting**

- GitHub — `trade-site-template` marked as a template repository
- Vercel or Netlify — one hosting project per client repo (tied to the forms decision above)

## 4. Architecture: two phases

**Phase 1 — One-time setup.** Build `trade-site-template` once, carefully. This is where all design/engineering judgment gets spent.

**Phase 2 — Repeatable per-client loop.** Every new client is generated from the finished template in minutes, with no manual cleanup, no re-explaining rules, and no drift between clients unless deliberately introduced.

## 5. Repo structure

```
trade-site-template/                (GitHub template repo)
├── design-system/
│   ├── tokens/
│   │   ├── plumbing.css
│   │   ├── auto-repair.css
│   │   └── hvac.css
│   ├── components/                 (shadcn + react-bits + Aceternity, pulled/pasted — only what's reused)
│   └── ANTI_PATTERNS.md
├── docs/
│   └── niches/
│       ├── plumbing.md
│       ├── auto-repair.md
│       └── hvac.md
├── src/                            (AstroWind scaffold, stripped of demo content)
│   ├── layouts/
│   ├── pages/
│   └── assets/styles/tailwind.css
├── content.schema.json
├── CLAUDE.md
├── .claude/
│   ├── rules/
│   └── skills/                     (frontend-design, gsap, seo-audit)
└── package.json
```

Per-client repos (`ira-hansen-plumbing`, etc.) are generated from this template and additionally contain only:

```
content.json        (this business's real data — name, phone, services, reviews, niche)
```

## 6. Design guardrails

**CLAUDE.md (root, stable rules):**

- Stack declaration (Astro + Tailwind + TS + shadcn + react-bits/Aceternity)
- Hydration rule: only `client:visible` on the specific interactive island that needs it, never `client:load` on a whole page
- Default: prefer react-bits over Aceternity unless the niche brief calls for a dark/dramatic direction
- Process rule: state the 4-6 hex palette and 2 type choices for this client before writing code, and confirm none are the generic AI-design defaults (cream+terracotta, near-black+acid-green, broadsheet hairline-rule layouts)
- One signature element per client, everything else quiet

**ANTI_PATTERNS.md:** the specific generic-AI-look tells to check against before shipping (centered-hero-plus-3-icon-cards, unmodified shadcn defaults, numbered 01/02/03 markers where content isn't actually sequential)

**Installed skills:** Anthropic `frontend-design`, MengTo `gsap`, MengTo `seo-audit`

**Niche token files:** 4-6 hex palette + type pairing per niche, grounded in the actual trade (e.g. copper/water-blue for plumbing, industrial grey + wrench-orange for auto repair, cool blue-steel for HVAC) — not a generic "professional" default

**Niche briefs (`docs/niches/*.md`):** the specific sections that niche needs (emergency banner, before/after slider, service-area map, booking flow) plus 2-3 reference links explicitly scoped as "structure and content reference only, not visual style to copy"

## 7. Niche-specific requirements (v1 launch set)

| Niche       | Required sections                                                            | Token direction                                                  |
| ----------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Plumbing    | 24/7 emergency banner, service list, quote form, service-area map            | Copper / water-blue                                              |
| Auto repair | Before/after or garage-photo gallery, service list, booking/estimate flow    | Industrial grey + wrench-orange (dark direction acceptable here) |
| HVAC        | Seasonal maintenance plan upsell, service list, quote form, service-area map | Cool blue-steel                                                  |

## 8. Content contract (`content.schema.json`)

Fields every client's data must supply, matching the Notion leads database columns:

- Business name, phone, address, category/niche
- Website status (for internal tracking, not rendered)
- Services list
- Reviews/testimonials (pulled from Google Places data where available)
- Signature-element notes (optional override if a specific direction was already agreed with the client)

## 9. One-time build sequence (Phase 1)

1. **Scaffold and strip AstroWind** — clone `onwidget/astrowind`, confirm it runs (Astro v6, Tailwind v4, Node ≥ 22.12), delete demo blog/testimonial/widget content, keep layouts/sitemap/image optimization/SEO plumbing.
2. **Push and mark as a GitHub template repo** — create `trade-site-template`, push, enable "Template repository" in settings.
3. **Pull component primitives — only what's reused** — `npx shadcn@latest add` for core primitives (button, card, accordion, nav, form); pull 2-3 react-bits components via its CLI; copy-paste one or two Aceternity snippets only where a niche brief calls for it.
4. **Write the guardrails** — `CLAUDE.md`, `ANTI_PATTERNS.md`, install the three skills via `npx skills add`.
5. **Build the niche token files and briefs** — per-niche CSS tokens and `docs/niches/*.md`.
6. **Define `content.schema.json`** — lock the data shape matching the Notion columns.
7. **Wire the form backend once** — decide Netlify Forms vs. Formgrid, configure in the template so every client repo inherits a working form.
8. **Dry-run the full loop on one test client** — "Use this template" → fake `content.json` → run `claude` → confirm guardrails load and the build deploys cleanly, before pointing this at a real client.

## 10. Repeatable per-client loop (Phase 2)

```bash
gh repo create <client-name> --template yourorg/trade-site-template
# drop in real content.json pulled from Notion
claude   # builds inside the repo; CLAUDE.md and skills already loaded
# review, commit, deploy to that client's own Vercel/Netlify project
```

No cleanup step. No re-explaining rules. The only per-client judgment calls are: confirm the niche, review the signature element Claude Code proposes, and check the "Visual Variant Used" field in Notion to avoid two direct competitors in the same city getting visibly similar sites.

## 11. Open decisions before starting

- **Form backend:** Netlify Forms vs. Formgrid — must be settled before Step 7
- **Hosting provider:** Vercel vs. Netlify — cascades from the forms decision
