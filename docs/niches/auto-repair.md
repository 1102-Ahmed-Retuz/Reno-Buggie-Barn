# Auto-repair

## Default section flags (`src/config/niches.ts`)

`emergency247: false` · `bookingWidget: true` · `coupons: true`
· `brandLogos: 'makes-serviced'` · `galleryType: 'shop-photos'`
· `serviceAreaMap: false` (hours/location instead) · `trustBadges: 'makes-serviced'`

## Typical services

Oil changes, brake service, engine diagnostics, tire service/alignment,
transmission service, AC repair. Pull the real list from
`content.json.services`.

## Tone & urgency — explicitly NOT emergency-framed

This is the one niche where the 24/7-emergency playbook is wrong. Auto
repair customers plan a shop visit; they don't need a burst-pipe-style
banner. Lead with **booking convenience** (online appointment booking),
**price transparency** (coupons/specials), and **trust in the shop** (makes/
models serviced, years in business) instead of urgency.

## No service-area map — hours/location instead

Customers come to the shop rather than the shop coming to them, so a
service-radius map is the wrong section. Replace it with prominent hours and
a map/directions to the physical location.

## Dark visual direction is OK here specifically

Auto-repair is the one niche where a dark, industrial aesthetic (garage/shop
feel) is an appropriate default rather than a light corporate-blue site —
see `design-system/tokens/auto-repair.css`, which defaults to a dark
background. This is a deliberate niche-specific choice, not a generic
"AI dark mode" default — don't carry it over to plumbing/HVAC.

## Token direction

Industrial grey + wrench-orange (`design-system/tokens/auto-repair.css`).
Oswald (condensed, technical) as the heading font reinforces the garage/shop
feel — don't swap it for a soft rounded sans that reads as generic-corporate.

## Reference links (structure/content reference only — not visual style to copy)

- RepairPal / independent shop directory listings — for service-list and
  pricing-transparency conventions.
- Google Business Profile examples for auto shops — for how hours/booking
  CTAs are typically surfaced.
