# Anti-patterns

Things that make a site look like every other AI-generated landing page.
Check against this list before calling a client build done.

## Banned default palettes

- Cream/off-white background + terracotta/burnt-orange accent. This is the
  single most common LLM-default palette — if you didn't deliberately choose
  it from a niche token file, you've probably reproduced it by accident.
- Near-black background + acid-green accent. Same problem, dark-mode version.
- Any palette not sourced from `design-system/tokens/*.css`. Every client site
  activates exactly one niche token file via `data-niche` — if a color isn't
  one of `--aw-color-primary/secondary/accent` (or a shade derived from them),
  it doesn't belong on the page.

## Banned layout patterns

- **Centered hero + 3 icon cards below it.** The generic "AI SaaS landing
  page" skeleton. A trade site's hero needs a phone number and a CTA in the
  first viewport, not an abstract value-prop card grid.
- **Fake sequential markers** (`01`, `02`, `03` next to unrelated content, or
  a "How it Works" with steps that aren't actually sequential). Only use
  numbered steps for `processSteps` where the steps are genuinely ordered.
- **Unmodified shadcn defaults.** Shipping `button.tsx`/`card.tsx` etc. with
  their out-of-the-box neutral-gray styling instead of letting them inherit
  the niche's `--primary`/`--secondary`/`--accent` (already wired in
  `tailwind.css` — see `CLAUDE.md`). If a shadcn component still looks gray
  after a build, something broke the token wiring; fix that, don't leave it.
- **Animation on every section.** One signature element per site (see
  `CLAUDE.md`). If everything moves, nothing reads as intentional.
- **Stock testimonial/feature copy left in from the AstroWind scaffold.**
  Every section on a shipped client site should trace to `content.json` or
  the niche brief — not template placeholder text.
