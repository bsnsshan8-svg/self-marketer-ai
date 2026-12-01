# Design pass 2

## Visual and content changes
- Rebuild the coin with the colour logo on both clean circular faces: a navy, soft-cobalt-ringed back generated without the inverted image, plus a smoother antialiased WebGL rim and matching CSS fallback.
- Replace hero client-logo chips with seven floating platform/review chips using inline brand icons and individual parallax.
- Remove the founder block, its placeholders and every displayed personal name; keep the brand and existing email/WhatsApp contact links.
- Add “Websites that put real businesses online” with four browser-frame cards, supplied labels, honest provenance and navy placeholders until the four `/public/work/*.webp` images arrive.

## Motion system
- Install GSAP and connect one Lenis/GSAP ticker; disable smooth/scrubbed motion for reduced motion and use native-touch behaviour on mobile.
- Add client-only hero word masks, a brief hero pin/parallax transition, reusable heading/card reveals, section-number fills and background transitions without hidden static CSS defaults.
- Convert the existing offer strip to GSAP horizontal scrubbing and the handbook modules to a pinned stacked-card sequence on desktop; keep both readable in normal flow on mobile/reduced motion.
- Drive marquee velocity/direction from Lenis, add desktop magnetic buttons and underline wipes, clean up triggers/listeners on unmount, and refresh after fonts/images.

## Verification
- Exercise the menu, tour, cookie controls, WhatsApp links and proof lightbox.
- Check 375px and 1440px for overflow and console errors, include reduced-motion coverage, run the relevant tests and automatic build, then commit without publishing.
