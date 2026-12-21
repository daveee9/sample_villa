# CLAUDE.md — Website project (frontend)

Shared rules come from G:\Dev\CLAUDE.md and my user CLAUDE.md. This file adds the website rules.

## Skills vs my rules
If a skill's instructions conflict with my CLAUDE.md rules, my rules win.

## Start of every session
- Use the `frontend-design` skill before writing or restyling any UI.
- Check `docs\brief\` and `brand_assets\` first. Real logos, colors, photos and copy always beat placeholders.

## Design before code
1. Read the brief and the references in `docs\brief\references\`.
2. Propose 3 distinct directions (mood, palette, type pairing, hero layout, how content is shown).
3. Wait for me to pick one. No code before that.
4. Build one section at a time.

## References
- References are inspiration for feel, not something to copy.
- Only match a design exactly if I say it is my own mockup.
- Never copy another site's text, logo, images or illustrations.

## Preview and screenshots
- Serve: `node G:\Dev\_tools\serve.mjs` from the project folder (http://localhost:3000, fixed port). If 3000 is busy, check what is already running before starting anything.
- Screenshot: `node G:\Dev\_tools\screenshot.mjs http://localhost:3000 [label]`, which saves to `.screenshots\` in the project folder.
- Always preview on localhost, never file:///.
- After screenshots, read the PNGs and check: spacing, type sizes and weights, colors, alignment, tap targets (44px min), nothing cut off.
- At least 2 screenshot-and-fix rounds before telling me it's done.

## Stack defaults
- Simple sites: plain HTML + CSS + a little JS, or Tailwind with a real build step. The Tailwind CDN script is for quick prototypes only, never for a live site.
- Bigger sites or anything with logins/data: Next.js (App Router) + TypeScript + Tailwind. Ask first.
- Mobile-first. Content works without JavaScript where possible.
- Videos: embed (YouTube etc.) lazily, or short compressed MP4s (720p, under ~5 MB each). Ask before adding big media.

## Anti-generic guardrails
- No default Tailwind blue/indigo/violet as the brand color. Derive the palette from the brand.
- No purple gradients, glows or glassmorphism unless the brand calls for it.
- Max 2 fonts (display + body). Tight tracking on big headings, about 1.6 line-height on body.
- Name every color and spacing value once (CSS variables or Tailwind theme). Spacing on a 4px scale. Max 6 text sizes.
- Only animate transform and opacity. Never transition-all. Respect prefers-reduced-motion.
- Every clickable element has hover, focus-visible and active states.
- Accessibility: alt text, real buttons/links, visible focus, color contrast AA, one h1 per page.

## Don't
- Add sections, features or claims I didn't ask for. Suggest them instead.
- Stop after one screenshot pass.
