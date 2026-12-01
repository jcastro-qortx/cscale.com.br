# site-motion-effects Specification

## Purpose

Provide cohesive, editorial-grade GSAP 3.15 motion choreography and microinteractions across the CoreScale website while preserving 100% zero-JS content visibility, keyboard accessibility, and strict `prefers-reduced-motion` compliance.

## ADDED Requirements

### Requirement: Local GSAP 3.15 runtime and hover-safe styling
The site SHALL serve GSAP 3.15.x core and required official plugins (`ScrollTrigger`, `SplitText`, `Flip`, `DrawSVGPlugin`, `MotionPathPlugin`, `TextPlugin`) locally from `/js/vendor/` without external runtime CDN requests. Interactive hover styling SHALL NOT overwrite the element's full inline `style` attribute in JavaScript, ensuring GSAP `transform` and `opacity` animations do not conflict with hover states.

#### Scenario: Vendor scripts load locally
- **WHEN** a visitor loads a page that uses GSAP motion effects
- **THEN** all GSAP scripts are served from `/js/vendor/*.min.js` at version 3.15.x with zero third-party script requests

#### Scenario: Hovering an animated card preserves GSAP state
- **WHEN** a desktop visitor hovers over a Bento tile, Case card, or Blog card after or during a GSAP scroll reveal
- **THEN** the hover effect applies smoothly via CSS rules or GSAP tweens without resetting transforms or inline styles managed by GSAP

### Requirement: Home hero editorial typography, SVG stroke, and 3-layer badge parallax
On capable desktop viewports with motion enabled, the home hero (`#topo` / `.cine-hero`) SHALL animate the main headline via `SplitText` masked line reveals without altering screen-reader semantics, draw the AWS arrow/smile SVG stroke on entrance, and apply subtle multi-layer `gsap.quickTo()` pointer parallax across the Credentials badge card layers.

#### Scenario: Desktop hero entrance
- **WHEN** a visitor opens the home page on a desktop viewport (`>= 1000px`, fine pointer) with `prefers-reduced-motion: no-preference`
- **THEN** the hero headline reveals line-by-line within clean overflow masks, the AWS smile stroke animates in, and moving the pointer over the Credentials card shifts its hexagonal layers and badge in depth

#### Scenario: Accessibility and resize stability with SplitText
- **WHEN** a visitor resizes the browser window or navigates with a screen reader
- **THEN** `SplitText` maintains natural text wrapping and readable accessible text without clipping or orphaned line wrappers

### Requirement: Interactive scroll journey navigation and staggered chapter choreography
Within the home scroll journey (`#jornada`), the side progress indicators (`.cine-progress`) SHALL allow visitors to click directly to each chapter using smooth scroll, and each chapter SHALL reveal its kicker, heading, description, and CTAs with an internal stagger while keeping all `home-hero-media` image and legibility guarantees intact.

#### Scenario: Clicking a journey progress indicator
- **WHEN** a desktop visitor clicks one of the chapter dots in `.cine-progress`
- **THEN** the page scrolls smoothly to the corresponding chapter position in the pinned `#jornada` timeline and updates the active indicator

### Requirement: Animated home Bento diagram, assessment terminal, KPI count-ups, and batch cards
On the home page with motion enabled, the Services Bento Grid (`#servicos`), Migration section (`#migracao`), Metrics strip (`#metricas`), Cases (`#resultados`), and Blog (`#blog`) SHALL animate with staggered `ScrollTrigger` choreography:
- Bento cards reveal in staggered sequence, and Tile `01` (`Migração para a AWS`) animates a lightweight flow pulse along the source-to-AWS connector while visible in the viewport.
- The `corescale assess --source vmware` terminal types/reveals its command and status lines sequentially upon scrolling into view.
- Numeric KPIs in `#metricas` and `#migracao` animate from zero/baseline to their target values once using snapped integer/decimal formatting while preserving exact final formatted text (`200+`, `500+`, `R$ 10m+`, `99,9%`, etc.).
- Case and Blog card grids animate item-by-item via `ScrollTrigger.batch` stagger.

#### Scenario: Migration terminal executes on scroll
- **WHEN** a visitor scrolls into `#migracao` with motion enabled
- **THEN** the terminal command and `✔` workload lines animate sequentially once, followed by the projected monthly savings and migration wave values

#### Scenario: Flow pulse pauses outside viewport
- **WHEN** the `#servicos` Bento grid leaves the viewport
- **THEN** the Tile `01` migration flow pulse animation pauses automatically to avoid background CPU/GPU work

### Requirement: Service pages, Next Shift, and listing page motion choreography
GSAP core and `ScrollTrigger` SHALL extend beyond the home page to service landing pages (`/msp/`, `/ia-generativa/`, `/migracao-vmware-aws/`, `/pagamento-boleto/`), `/the-next-shift/`, `/cases/`, and `/blog/` via a lightweight shared motion script (`/js/site-motion.js`), animating hero entrances, `[data-reveal]` / card grids, and page-specific interactive mockups:
- `/msp/`: staggered `CoreScale NOC` service status rows and telemetry counters.
- `/ia-generativa/`: `kiro-cli` terminal prompt and MCP status reveal.
- `/pagamento-boleto/`: animated `scaleY` cost-reduction bar chart and layered boleto/cost card depth entrance.
- `/migracao-vmware-aws/`: shared `corescale assess` terminal sequence.
- `/the-next-shift/`, `/cases/`, `/blog/`: lightweight `SplitText` hero headline reveal and staggered card grid reveals without scroll-jacking or pinning.

#### Scenario: Internal service page hero mockup animates on load
- **WHEN** a visitor opens `/msp/`, `/ia-generativa/`, `/migracao-vmware-aws/`, or `/pagamento-boleto/` with motion enabled
- **THEN** the hero copy and its corresponding visual panel (NOC dashboard, Kiro CLI, Assessment terminal, or Boleto & Cost chart) animate cleanly into view without layout shift

### Requirement: Progressive enhancement and reduced-motion compliance
All site content across every page SHALL remain 100% visible without JavaScript and without CSS `opacity: 0` initial-hide rules. When `prefers-reduced-motion: reduce` is active, GSAP SHALL NOT run scroll-scrubbed timelines, pinning, `SplitText` splits, pointer parallax, count-up ticks, or smooth scrolling; all elements SHALL render immediately in their final readable state.

#### Scenario: Reduced motion enabled across any page
- **WHEN** a visitor enables `prefers-reduced-motion: reduce`
- **THEN** no entrance animations, pinned timelines, parallax, or count-ups run, and every headline, card, metric, and mockup displays immediately in its final state

#### Scenario: JavaScript disabled or blocked
- **WHEN** JavaScript fails to execute
- **THEN** every section, headline, Bento tile, terminal, metric, and card remains completely visible and usable
