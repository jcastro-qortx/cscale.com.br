# Proposal

## Why

The CoreScale website currently bundles GSAP 3.12.7 + ScrollTrigger + Lenis exclusively on the home page, while all internal pages (`/catalogo/`, `/msp/`, `/ia-generativa/`, `/migracao-vmware-aws/`, `/pagamento-boleto/`, `/cases/`, `/blog/`, `/the-next-shift/`) have zero motion choreography. Even on the home page, high-visibility elements—such as the hero AWS credentials card, the multi-cloud-to-AWS Bento diagram, the assessment terminal, and KPI counters—are static, and the inline `data-hover` handler in `baseof.html` overwrites the `style` attribute directly, risking conflicts with GSAP transforms. Upgrading to GSAP 3.15.x unlocks all official plugins (`SplitText`, `Flip`, `DrawSVGPlugin`, `MotionPathPlugin`, `TextPlugin`, `ScrambleTextPlugin`) free of charge under the standard Webflow/GSAP license, allowing cohesive, editorial-grade motion across the entire site without compromising progressive enhancement or performance.

## What Changes

- **Upgrade GSAP vendor stack to 3.15.x** served locally from `hugo/static/js/vendor/` (core `gsap.min.js`, `ScrollTrigger.min.js`, `SplitText.min.js`, `Flip.min.js`, `DrawSVGPlugin.min.js`, `MotionPathPlugin.min.js`, `TextPlugin.min.js`), keeping Lenis for smooth scrolling on the home page.
- **Replace fragile inline `data-hover` style overwriting** in `hugo/layouts/_default/baseof.html` with clean CSS hover classes/rules so GSAP `transform` and `opacity` tweens never clash with pointer hover states.
- **Upgrade Home motion choreography (`hugo/layouts/index.html` + `hugo/static/js/cinematic.js`)**:
  - `SplitText` masked line reveal on the hero `<h1>` and `DrawSVGPlugin` stroke reveal on the AWS smile vector.
  - `gsap.quickTo()` 3-layer pointer parallax on the hero Credentials hexagonal badge card.
  - Clickable `.cine-progress` navigation dots with `lenis.scrollTo` and staggered chapter content reveals inside `#jornada`.
  - Staggered Bento Grid card reveals (`#servicos`) plus an animated migration pulse traveling along the Tile 01 source-to-AWS path (`MotionPathPlugin`).
  - Scroll-triggered sequential execution for the `#migracao` assessment terminal (`TextPlugin`) and snap-rounded KPI count-ups in `#metricas` and `#migracao`.
  - Staggered batch reveals for Cases (`#resultados`) and Blog (`#blog`) cards.
- **Add layout transitions & modal choreography on `/catalogo/` (`hugo/layouts/catalogo/list.html`)**:
  - Use `GSAP Flip` when filtering offers (`Todos`, `Segurança`, `Arquitetura`, `IA Aplicada`) so matching cards reposition smoothly instead of snapping via `display: none/flex`.
  - Animate `#diagram-modal` backdrop and panel open/close transitions.
- **Extend lightweight GSAP motion to internal pages (`hugo/static/js/site-motion.js` + selective script loading in `baseof.html`)**:
  - `/msp/`: staggered CoreScale NOC health-check rows and telemetry counters.
  - `/ia-generativa/`: `kiro-cli` terminal typing/reveal entrance.
  - `/pagamento-boleto/`: cost-reduction bar chart growth (`scaleY`) and card depth entrance.
  - `/migracao-vmware-aws/`: shared assessment terminal animation.
  - `/the-next-shift/`, `/cases/`, `/blog/`: lightweight `SplitText` hero entrance and `ScrollTrigger.batch` card reveals.

## Capabilities

### New Capabilities
- `site-motion-effects`: Site-wide GSAP 3.15 motion architecture, vendor plugin delivery, hover-conflict removal, home choreography upgrades, service mockup animations, and accessible reduced-motion / zero-JS guarantees.

### Modified Capabilities
- `catalog-offers`: Upgrade category filtering behavior to perform smooth FLIP layout repositioning transitions and animate diagram modal open/close states while preserving keyboard and screen-reader accessibility.

## Impact

- **Affected templates & partials:** `hugo/layouts/_default/baseof.html`, `hugo/layouts/index.html`, `hugo/layouts/catalogo/list.html`, `hugo/layouts/msp/single.html`, `hugo/layouts/ia-generativa/single.html`, `hugo/layouts/migracao/single.html`, `hugo/layouts/pagamento-boleto/single.html`, `hugo/layouts/the-next-shift/single.html`, `hugo/layouts/cases/list.html`, `hugo/layouts/blog/list.html`.
- **Static assets:** `hugo/static/js/vendor/` (GSAP 3.15.x plugins), `hugo/static/js/cinematic.js`, new `hugo/static/js/site-motion.js`, `hugo/static/css/cinematic.css`.
- **Tests:** `tests/site-audit.sh` extended with assertions for GSAP 3.15 vendor assets, Flip integration on `/catalogo/`, and absence of `data-hover` inline style clobbering regressions.
- **Backlog:** Linked to `TASK-3`.
