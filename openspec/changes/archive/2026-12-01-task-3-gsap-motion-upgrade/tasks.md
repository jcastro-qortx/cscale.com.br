# Tasks

## 1. GSAP 3.15 Vendor Stack & Hover Refactor

- [x] 1.1 Download and verify minified GSAP 3.15.x UMD bundles (`gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `Flip.min.js`, `DrawSVGPlugin.min.js`, `MotionPathPlugin.min.js`, `TextPlugin.min.js`) into `hugo/static/js/vendor/` and confirm version 3.15.x in file headers.
- [x] 1.2 Replace `bind('data-hover')` inline `style` clobbering in `hugo/layouts/_default/baseof.html` and convert `data-hover` usages across templates/partials (`rd-header.html`, `rd-cta.html`, `index.html`, `cases/list.html`, `blog/list.html`, service pages) to clean CSS hover classes that compose safely with GSAP transforms; verify hover transitions still work without resetting GSAP transforms.
- [x] 1.3 Update `hugo/layouts/_default/baseof.html` to selectively load GSAP 3.15.x + plugins per page/section (`Home`: full cinematic stack + Lenis; `/catalogo/`: `gsap`, `ScrollTrigger`, `SplitText`, `Flip`; service/listing/event pages: `gsap`, `ScrollTrigger`, `SplitText`, plus `TextPlugin` where terminals exist; simple pages like `/privacidade/` remain zero-GSAP) and verify rendered `<script defer>` tags in `hugo --cleanDestinationDir`.

## 2. Home Choreography Upgrades (`index.html`, `cinematic.js`, `cinematic.css`)

- [x] 2.1 Upgrade the Home hero entrance in `hugo/static/js/cinematic.js` and `hugo/layouts/index.html`: wait for `document.fonts.ready` (with fallback timeout), apply `SplitText` (`mask: 'lines'`, `autoSplit: true`) on the hero `<h1>`, and animate the AWS smile SVG stroke via `DrawSVGPlugin`; verify readable layout across 1280px/1440px/1920px and resize.
- [x] 2.2 Add 3-layer pointer parallax via `gsap.quickTo()` on the hero Credentials hexagonal badge card (`[data-cred-card]`) for desktop fine-pointer viewports; verify smooth cursor tracking and clean reset on `pointerleave`.
- [x] 2.3 Make `.cine-progress` journey dots clickable accessible buttons scrolling smoothly via `lenis.scrollTo` (or fallback) and add internal staggered reveals (kicker, title, copy, CTAs) per chapter in `#jornada`; verify clicking each dot scrolls to the matching chapter and updates active state.
- [x] 2.4 Upgrade `#servicos` Bento Grid with `ScrollTrigger.batch` card stagger and add an inline SVG migration pulse along Tile 01's connector path using `MotionPathPlugin`, automatically pausing outside the viewport via `ScrollTrigger`; verify pulse pauses off-screen.
- [x] 2.5 Add scroll-triggered `TextPlugin` terminal typing/check reveal to `#migracao` (`corescale assess --source vmware`) and snap-rounded KPI count-ups (`data-countup`) to `#metricas` and `#migracao`, plus `ScrollTrigger.batch` stagger on `#resultados` (Cases) and `#blog` cards; verify final formatted text matches original values (`200+`, `500+`, `R$ 10m+`, `99,9%`).

## 3. Catalog Flip Filtering & Diagram Modal (`catalogo/list.html`)

- [x] 3.1 Refactor category filtering in `hugo/layouts/catalogo/list.html` to use `GSAP Flip` (`Flip.getState` -> toggle visibility -> `Flip.from` with `absolute: true` scoped to the grid) when motion is enabled, falling back to instant filtering under `prefers-reduced-motion: reduce`; verify smooth card repositioning in desktop/mobile and `aria-selected` sync.
- [x] 3.2 Upgrade `openDiagramModal` and `closeDiagramModal` in `hugo/layouts/catalogo/list.html` with GSAP backdrop + panel open/close transitions while preserving `Escape` key closing, backdrop click, and body scroll lock restoration.

## 4. Internal Service Mockups, Listings & Event LP (`site-motion.js`)

- [x] 4.1 Create `hugo/static/js/site-motion.js` implementing `gsap.matchMedia()` hooks for `[data-split-hero]`, `[data-reveal]`, `[data-batch-grid]`, `[data-terminal]`, `[data-countup]`, `[data-noc-panel]`, `[data-kiro-terminal]`, and `[data-boleto-visual]`, with zero-JS visibility intact and no animations under `prefers-reduced-motion: reduce`.
- [x] 4.2 Wire motion hooks into `hugo/layouts/msp/single.html` (`CoreScale NOC`), `hugo/layouts/ia-generativa/single.html` (`kiro-cli`), `hugo/layouts/migracao/single.html` (`assessment` terminal), `hugo/layouts/pagamento-boleto/single.html` (cost-reduction bars & boleto depth), `hugo/layouts/the-next-shift/single.html` (lightweight SplitText + offer card batch), `hugo/layouts/cases/list.html`, and `hugo/layouts/blog/list.html`.

## 5. Verification, Audit & Deploy

- [x] 5.1 Extend `tests/site-audit.sh` to assert GSAP 3.15.x vendor assets, absence of `bind('data-hover'` style clobbering, `Flip.min.js` inclusion on `/catalogo/`, and `/js/site-motion.js` presence in build output; run `bash tests/site-audit.sh` and `hugo --source hugo --cleanDestinationDir --minify` and confirm 100% pass.
- [x] 5.2 Run headless Chromium verification across Home, `/catalogo/`, `/msp/`, `/ia-generativa/`, `/pagamento-boleto/`, and `/the-next-shift/` at desktop (`1440px`), mobile (`390px`), and `prefers-reduced-motion: reduce` checking zero console errors, zero horizontal overflow, working Flip filter, and full visibility without JS/reduced-motion.
- [x] 5.3 Update `TASK-3` status to `Done`, archive the OpenSpec change (`openspec archive task-3-gsap-motion-upgrade`), commit, push to `main`, and verify live HTTP 200 deployment on `https://corescale.com.br/`.
