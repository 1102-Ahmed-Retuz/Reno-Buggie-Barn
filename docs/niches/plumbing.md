# Plumbing

## Default section flags (`src/config/niches.ts`)

`emergency247: 'topbar+hero'` · `processSteps: 'optional'` · `financing: 'optional'`
· `galleryType: 'before-after'` · `serviceAreaMap: true` · `trustBadges: 'licensed-insured'`

## Typical services

Emergency leak repair, drain/sewer cleaning, water heater install & repair,
repiping, fixture installation, sump pump service. Keep the list to what the
specific client actually offers — pull from `content.json.services`, don't
invent extras.

## Tone & urgency

Plumbing is the most urgency-driven of the three niches — burst pipes and
active leaks are genuine emergencies. The 24/7 emergency banner and hero
badge are justified here in a way they aren't for, say, auto-repair. Lead
with responsiveness ("on-site within the hour") and licensing/insurance,
since a plumber is let into someone's home.

## Gallery: before-after

The signature framing for plumbing work is a before/after comparison (old
corroded pipe vs. repiped, flooded basement vs. dry). If building a
signature interactive element for this niche, a before/after image slider is
a strong, on-brief choice (react-bits or a simple custom island — keep it to
the _one_ signature element, per `CLAUDE.md`).

## Token direction

Copper + water-blue (`design-system/tokens/plumbing.css`). Copper reads as
"pipes/trade," blue reads as "water/trust" — avoid drifting toward generic
corporate blue without the copper accent, which is what makes it plumbing-
specific rather than any-service-business blue.

## Reference links (structure/content reference only — not visual style to copy)

- Angi's plumbing category pages — service list breadth and FAQ structure.
- Google's Local Business / Plumber schema.org examples — for accurate
  service-type-specific structured data expectations.
