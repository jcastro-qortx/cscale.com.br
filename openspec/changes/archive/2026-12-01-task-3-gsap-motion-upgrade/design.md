# Design

## Context

See `proposal.md` for motivation and `specs/site-motion-effects/spec.md` + `specs/catalog-offers/spec.md` for behavioral requirements.

Current state observed in the repository:
- `hugo/static/js/vendor/` contains `gsap.min.js` (v3.12.7), `ScrollTrigger.min.js` (v3.12.7), and `lenis.min.js`.
- `hugo/layouts/_default/baseof.html` loads GSAP, ScrollTrigger, Lenis, and `/js/cinematic.js` only inside `{{ if .IsHome }}`.
- `hugo/layouts/_default/baseof.html` also implements a `DOMContentLoaded` `bind('data-hover', ...)` helper that concatenates `base + ';' + ov` onto `el.setAttribute('style', ...)` on `mouseenter`/`mouseleave`. Because `transform` and `box-shadow` live in inline styles on Bento tiles, Case cards, Blog cards, and CTA buttons, mutating `style` via `setAttribute` overrides GSAP-managed transforms.
- `hugo/layouts/catalogo/list.html` filters `.cat-card` nodes by toggling `card.style.display = 'flex' / 'none'` and toggles `#diagram-modal` synchronously.
- Service layouts (`msp/single.html`, `ia-generativa/single.html`, `migracao/single.html`, `pagamento-boleto/single.html`), `the-next-shift/single.html`, `cases/list.html`, and `blog/list.html` have rich UI mockups and card grids (`CoreScale NOC`, `kiro-cli`, `corescale assess`, Boleto cost-reduction bars) with no GSAP integration.

## Goals / Non-Goals

**Goals:**
- Upgrade GSAP to `3.15.x` locally in `hugo/static/js/vendor/` with zero runtime CDN calls (preserving CloudFront/S3 self-contained delivery and CSP/latency hygiene).
- Load plugins selectively by page/section so lightweight pages (e.g. `/privacidade/`, blog articles) do not download unnecessary plugin bundles.
- Eliminate `data-hover` inline `style` clobbering across all templates.
- Preserve 100% visibility when JavaScript is disabled or `prefers-reduced-motion: reduce` is set (initial hidden states applied strictly inside GSAP `matchMedia()`, never in CSS).
- Preserve all `tests/site-audit.sh` assertions and `home-hero-media` size/legibility budgets.

**Non-Goals:**
- Replacing Lenis with `ScrollSmoother` (which requires wrapping the entire document in `#smooth-wrapper`/`#smooth-content` and introduces `position: sticky` risks with `rd-header.html`).
- Adding scroll-jacking or pinned stages to `/catalogo/`, `/the-next-shift/`, or service pages.
- Altering Hugo content copy, pricing, or media assets (`hero-shift.*`, `journey-*.webp`).

## Decisions

### D1. GSAP 3.15.x local vendor bundle & selective loading per page
Download official minified UMD builds of `gsap@3.15.0` from npm/jsDelivr during development and commit them into `hugo/static/js/vendor/`:
- Always loaded on motion-enabled pages (Home, `/catalogo/`, `/msp/`, `/ia-generativa/`, `/migracao/`, `/pagamento-boleto/`, `/the-next-shift/`, `/cases/`, `/blog/`):
  - `gsap.min.js`
  - `ScrollTrigger.min.js`
  - `SplitText.min.js`
- Home-only (`{{ if .IsHome }}`):
  - `lenis.min.js`
  - `DrawSVGPlugin.min.js` (AWS logo arrow + optional vector accents)
  - `MotionPathPlugin.min.js` (Tile 01 migration flow pulse)
  - `TextPlugin.min.js` (also loaded on `/migracao-vmware-aws/` and `/ia-generativa/` for terminal typing)
  - `/js/cinematic.js`
- Catalog-only (`{{ if eq .Section "catalogo" }}`):
  - `Flip.min.js`
- Shared internal-page orchestrator:
  - `/js/site-motion.js` loaded on non-home landing/listing pages (or unified helper shared cleanly without duplicating `ScrollTrigger` setup).
- Rationale: Keeps `/privacidade/` and individual `/blog/`/`/cases/` article pages ultra-light while delivering full capabilities where they create clear UX value.
- Alternative rejected: Loading all 7 plugins globally in `baseof.html`. Rejected to avoid unnecessary JS bytes on simple text pages.

### D2. Replacing `data-hover` inline style clobbering with CSS classes
Replace the `bind('data-hover', ...)` inline `style` replacement in `baseof.html` with lightweight utility classes (e.g. `.cs-hover-lift`, `.cs-btn-amber`, `.cs-btn-ghost`, `.cs-card-hover`, `.cs-nav-link`) in a shared `<style>` block in `baseof.html` (or `/css/motion.css`), keeping `data-focus` or converting focus styles to `:focus-visible` rules as well.
- Rationale: CSS `:hover` rules on `border-color`, `box-shadow`, and `background` compose cleanly or yield to GSAP when `transform` is handled consistently (`clearProps: 'transform'` after entrance tweens so CSS `:hover { transform: translateY(-3px) }` works seamlessly!).
- Alternative rejected: Patching `bind('data-hover')` to parse CSS strings into individual `el.style[prop]`. Still brittle when GSAP writes `translate3d(...)` on `el.style.transform`.

### D3. Home choreography upgrades (`cinematic.js` + `index.html`)
1. **Hero SplitText + DrawSVG**:
   - Wait for `document.fonts.ready` (with a short safety timeout, e.g., 400ms) before running `SplitText.create(h1, { type: 'lines', mask: 'lines', autoSplit: true, onSplit(...) })` so line breaks are measured against `Manrope` rather than fallback system fonts, preventing FOUT line shifts.
   - Animate the AWS smile SVG `<path>` elements in `.hero-credential` using `DrawSVGPlugin` (`from('0%', { duration: 0.7, stagger: 0.12 })`).
2. **Credentials Card 3-Layer Parallax**:
   - Add semantic data attributes/classes (`[data-cred-card]`, `[data-cred-layer="outer|inner|badge"]`) on the hero Credentials card in `index.html`.
   - Use `gsap.quickTo(..., 'x' | 'y', { duration: 0.45, ease: 'power3.out' })` on `pointermove` (only on `(min-width: 1000px) and (pointer: fine)` and no reduced motion), resetting gently on `pointerleave`.
3. **Interactive Journey Dots (`.cine-progress`)**:
   - Convert `.cine-progress span` into accessible `<button type="button" aria-label="Capítulo 01: Migração para a AWS">` controls (or keep `span` compatible with existing CSS and bind click + `role="button"`/`tabindex="0"`, or update CSS selector `.cine-progress button, .cine-progress span`). Using `<button type="button">` with CSS updated in `cinematic.css` is cleaner for keyboard accessibility.
   - Label each chapter offset in the pinned timeline (`tl.addLabel('ch-' + i, at + 0.6)`) and scroll smoothly via `lenis.scrollTo(st.labelToScroll('ch-' + i), { duration: 1.0 })`.
   - Stagger `.cine-chapter-kicker`, `h3`, `p`, `.cine-ctas` inside each chapter instead of animating `.cine-chapter` as a single flat block.
4. **Bento Grid (`#servicos`) + Tile 01 Migration Flow**:
   - Animate `.rm-bento > a` with `ScrollTrigger.batch` / staggered `fromTo` (`clearProps: 'transform'`).
   - Add a small inline SVG connector path + glowing dot inside Tile 01's dashed arrow area and animate the dot with `MotionPathPlugin` (`repeat: -1`, paused/resumed via `ScrollTrigger` `onEnter`/`onLeave`/`onEnterBack`/`onLeaveBack` so zero work runs off-screen).
5. **Terminal `#migracao` & Metrics `#metricas`**:
   - Add `data-terminal` / `data-term-line` attributes on the assessment terminal lines so `TextPlugin` types the command (`$ corescale assess --source vmware`), then reveals each `✔` line with `stagger: 0.18`, followed by count-ups (`R$ 214k`, `6`).
   - Add `data-countup` attributes with explicit `data-target`, `data-prefix`, `data-suffix`, `data-decimals` on numeric KPIs in `#metricas` and `#migracao` so the original HTML text remains 100% readable without JS, and GSAP interpolates a proxy object (`{ val: 0 }`) updating `textContent` with Brazilian formatting (`99,9%`, `200+`, `500+`, `R$ 10m+`).

### D4. Catalog Flip filtering & Diagram Modal (`catalogo/list.html`)
- On filter click:
  1. Update `aria-selected` and button styles immediately.
  2. If `Flip` is loaded and `!reducedMotion`:
     - Capture `var state = Flip.getState(cards)`.
     - Toggle `card.style.display = matches ? 'flex' : 'none'`.
     - Run `Flip.from(state, { duration: 0.45, ease: 'power2.out', stagger: 0.03, absolute: true, nested: true, onEnter: ..., onLeave: ... })`, clearing inline `transform`/`opacity` on completion.
  3. Otherwise, toggle `display` synchronously.
- On `#diagram-modal` open/close:
  - Animate modal backdrop (`opacity`) and inner card (`opacity`, `scale`, `y`) via GSAP when motion is enabled, setting `display: none` in `onComplete` on close so Escape/click-outside stays responsive without visual snapping.

### D5. Internal Service Mockups & Listings (`site-motion.js`)
Use opt-in `data-*` hooks (`[data-reveal]`, `[data-batch-grid]`, `[data-split-hero]`, `[data-noc-panel]`, `[data-kiro-terminal]`, `[data-boleto-visual]`, `[data-terminal]`, `[data-countup]`) in `site-motion.js`:
- Keeps page templates declarative and minimal.
- `gsap.matchMedia()` enforces `(prefers-reduced-motion: no-preference)` across all hooks.
- Every section retains full HTML visibility prior to JS execution (`gsap.fromTo` / `gsap.from` runs only after GSAP initializes).

## Risks / Trade-offs

- **FOUT / line-wrap mismatch on `SplitText`** → Wait for `document.fonts.ready` (capped at 400ms) and use `autoSplit: true` in GSAP 3.15 `SplitText` so line masks recalculate cleanly on viewport resize.
- **White-flash or invisible content if JS throws mid-init** → Wrap each independent feature initializer (`initHero`, `initJourney`, `initBento`, `initTerminals`, `initCountups`) in isolated guards/try-catch blocks and never set `opacity: 0` in CSS.
- **Sticky header offset with `Flip` (`absolute: true`)** → Scope `Flip.getState` to `.cat-card` inside `#catalog-grid` with `position: relative` on the grid container so absolute-positioned exiting cards never jump relative to the viewport or overlap the header.
- **`tests/site-audit.sh` regressions** → Keep all existing IDs, attributes (`id="rm-menu-btn"`, `data-filter`, `aria-current="page"`, `data-contact-form`, etc.), and media attributes intact, and add new audit checks for GSAP 3.15 vendor assets and Flip usage.

## Migration Plan

1. Fetch and verify `gsap@3.15.0` minified files (`gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `Flip.min.js`, `DrawSVGPlugin.min.js`, `MotionPathPlugin.min.js`, `TextPlugin.min.js`) into `hugo/static/js/vendor/`.
2. Refactor `data-hover` in `baseof.html` and templates to CSS classes + selective script tags.
3. Upgrade `cinematic.js`, `cinematic.css`, and `index.html`.
4. Upgrade `catalogo/list.html` with Flip + modal tweening.
5. Add `site-motion.js` and wire hooks in `/msp/`, `/ia-generativa/`, `/migracao/`, `/pagamento-boleto/`, `/the-next-shift/`, `/cases/`, and `/blog/`.
6. Extend `tests/site-audit.sh`, build with Hugo (`--cleanDestinationDir --minify`), visually/headlessly verify desktop + mobile + reduced-motion, and deploy via `main` push.
