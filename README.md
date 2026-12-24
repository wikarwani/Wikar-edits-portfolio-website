# Wikar Films – portfolio (handoff for Google Antigravity)

A scroll-driven filmmaker portfolio. Vanilla HTML/CSS/JS, no build step, no dependencies.
Open `index.html` through any static server (e.g. `npx serve .`) – do not use file:// if you add video.

## What it is
1. **Hero (the signature moment).** First screen = full scene: glass sphere holding the portrait, 9 glass video cards orbiting, glowing rings.
   Scroll: cards orbit a little → spiral into the sphere → portrait blurs away → sphere + rings shrink to a small glass ball → headline "Beyond the frame." appears.
   The start is deliberately fast: the first 1–2 mouse-wheel notches already move the cards.
   Pointer parallax on desktop (cards and sphere follow the mouse slightly).
2. Ticker strip → statement (huge sliding type) → **pinned horizontal "process" section** → work grid (3D tilt + glare, clip-path reveal, parallax) → lime colour break with floating glass ball → rounded footer panel with tilting portrait.
3. Polish: scroll progress bar, custom cursor (desktop/fine pointer only), magnetic buttons, word-by-word heading reveals, reduced-motion support.

## Files
- `index.html` – markup. Hero cards are `.c` elements; `data-a` = starting angle on the orbit, `--w/--h` size as a fraction of the sphere diameter, `--g` thumbnail background.
- `css/styles.css` – tokens in `:root`, then sections in page order.
- `js/main.js` – one IIFE. `size()` = responsive geometry, `frame()` = hero timeline, `sections()` = parallax/marquee, `extras()` = progress/cursor/process/tilt.
- `assets/portrait.jpg` – portrait used in sphere and footer. `assets/bubble-intro-reference.mp4` – the original reference animation (not used by the page; reference only).

## Design tokens
ink `#02070d` · deep teal `#06201f` · cyan `#46d9ff` · lime `#cfff2e` · paper `#f2f5ee`.
Fonts (Google Fonts): Bricolage Grotesque (display, use width axis 75) + Instrument Serif (body).

## TODO for the production build
1. **Replace placeholders with real work.** The 9 hero cards and 6 work tiles use gradient placeholders. Put real stills in `assets/work/` and set e.g. `style="--g:url(assets/work/mountain.jpg) center/cover"`. Link each tile to a video (YouTube/Vimeo embed in a lightbox or a /work/[slug] page).
2. Replace dummy links: `mailto:hello@example.com`, Instagram/YouTube/Vimeo `#`.
3. Review copy (all placeholder): headline, process steps, ticker words, "Wikar Films" brand name, © line. Brand name was taken from the original video filename.
4. Add SEO/social: meta description, Open Graph image, favicon, `lang`, structured data (Person / VideoObject).
5. Accessibility pass: the hero is decorative-heavy; check focus order, add skip link, keep `prefers-reduced-motion` behaviour (cards still scroll-driven but without smoothing; cursor/magnetic/tilt disabled).
6. Performance: serve fonts self-hosted, convert images to AVIF/WebP, lazy-load below-the-fold media. The hero is DOM/CSS only (no video), updates only transform/opacity.
7. Optional upgrades: swap the hand-rolled scroll maths for GSAP ScrollTrigger + Lenis smooth scrolling; add a real project detail page; add a contact form (Formspree/Resend).
8. Test: iPhone Safari (100svh, safe-area insets), Android Chrome, Firefox, 4K, ultrawide, landscape phones (hero switches layout when height > width × 1.05).

## Prompt to paste into Antigravity
> Take this static project and turn it into a production-ready portfolio site. Keep the hero scroll animation exactly as designed (see js/main.js header comment for the timeline) and keep the visual design. Do: (1) move it to a modern setup (Vite or Next.js) without changing behaviour, (2) make all work tiles and hero cards data-driven from a single `projects` array with image, title, duration and video URL, (3) add a lightbox video player for each project, (4) wire the contact form, (5) add SEO/OG meta, sitemap and a11y fixes from README TODO, (6) keep Lighthouse performance ≥ 90 on mobile, (7) test at 390px, 768px, 1440px and 2560px wide.
