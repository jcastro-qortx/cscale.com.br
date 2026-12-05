# Design

## Context

See `proposal.md` for motivation and `specs/assessment-landing/spec.md` for the required behavior.

Current state, observed in the repository:

- Hugo site with one layout per section (`hugo/layouts/<section>/list.html` or `single.html`). Section pages call `partial "rd-header.html"`, `rd-cta.html` and `rd-footer.html` inside `define "main"`. The `/catalogo/` page (`layouts/catalogo/list.html` + `content/catalogo/_index.md`) is the closest model for a standalone marketing page.
- `baseof.html` renders SEO metadata from page params (`canonical`, `og:*`, `twitter:*`, JSON-LD) and handles every `[data-contact-form]`: it validates, posts `{name, email, phone, website}` to `https://98wsgzys1j.execute-api.us-east-1.amazonaws.com/contact` and shows success. It ignores the HTTP status, so a 400 from the Lambda still shows "sent".
- The contact Lambda (`terraform/lambda/contact.py`) already accepts optional `company` and `message` (10 to 5000 characters) and e-mails the team with subject `[CoreScale Site] Nova mensagem de {name}`. CORS allows only the site origin.
- Microsoft Bookings URL already used on `/the-next-shift/`: `https://bookings.cloud.microsoft/book/corescalecscalecombr1@cscale.com.br/?ismsaljsauthenabled`.
- Header CTA "Diagnóstico gratuito" (desktop and mobile menu) points to WhatsApp.
- Visual system: navy `#0A1322`/`#1A2333`, accent `#FF9900`, Manrope + JetBrains Mono, the editorial "credential line" kicker introduced on the home and catalog (no orange pill), `cs-btn-amber`/`cs-btn-ghost` buttons, GSAP reveals via `data-reveal` in `cinematic.js`.
- The campaign creative is 1080x1350 (4:5). It is not in the repository yet; the user will place `criativo-linkedin-assessment-corescale.png` at the repository root.

## Goals / Non-Goals

**Goals:**

- One focused page that converts campaign traffic, reusing site components and the existing contact pipeline.
- Truthful copy: migration assessment for environments outside AWS, no program names, no guaranteed numbers.

**Non-Goals:**

- Backend or infrastructure changes (Lambda, SES, Terraform).
- A separate thank-you page, analytics or pixel setup.
- An optimization assessment for workloads already on AWS.

## Decisions

### D1. Section page at `/assessment-aws/`
Create `content/assessment-aws/_index.md` (title, description, `og_image` param) and `layouts/assessment-aws/list.html`, mirroring `/catalogo/`. The page is indexed by default, so Hugo adds it to the sitemap.
- Alternative rejected: a standalone page under `content/assessment-aws.md` with `type`. The section pattern matches the catalog and keeps the URL with a trailing slash.

### D2. Page structure (pt-BR copy)
1. **Hero:** credential line "Assessment de migração | Sem custo e sem compromisso"; H1 "Assessment AWS gratuito: seu ambiente com dados reais" with the second clause in orange, like the creative; supporting copy about planning the migration or modernization to AWS with visibility, without surprises; primary CTA "Solicitar meu assessment" (anchor to the form) and secondary "Agendar uma conversa" (Bookings). AWS Partner badge (`/corescale-badge.png`) on the right on desktop.
2. **Para quem é:** cards for own datacenter / VMware, Azure, Google Cloud, OCI and hybrid. One sentence makes clear the assessment targets workloads that will move to AWS.
3. **Como funciona (4 etapas):** Coletar (read-only data collection from the current environment), Analisar (utilization, dependencies, licensing), Desenhar e custear (target AWS architecture and cost estimate), Decidir (business case and migration plan in waves).
4. **O que você recebe:** inventory and dependency map, current versus AWS cost comparison (estimate), business case, target architecture, migration waves and roadmap, executive readout.
5. **Fora do escopo do assessment gratuito:** the migration itself, changes to the environment, penetration tests, formal compliance audits.
6. **FAQ:** "É mesmo sem custo?", "Que acesso vocês precisam?" (read-only collection, nothing changes in the environment), "Quanto tempo leva?" (depends on size; scope is agreed in the first conversation), "Já estou na AWS, serve para mim?" (no: points to `/#contato`), "O que acontece depois?" (CoreScale presents the plan; going ahead with the migration is a separate decision).
7. **Conversão:** form plus Bookings button, then the shared `rd-footer`. The generic `rd-cta` block is left out so the page has a single conversion path.
No numbers for duration, accounts or servers are published: the user redirected the scope toward migration and did not approve publishing limits.

### D3. Form fields and campaign tagging
Fields: `nome`, `email`, `telefone`, `empresa` (required); `ambiente` (optional select: Datacenter próprio / VMware, Azure, Google Cloud, OCI, Híbrido / outro); `desafio` (optional textarea); honeypot `website`. The handler builds `message` as `[Assessment AWS] Ambiente: <ambiente>. <desafio>`, which always satisfies the Lambda minimum of 10 characters, and sends `company`. The team sees the tag in the e-mail body. The form element carries `data-contact-form data-campaign="assessment-aws"`; the handler adds the tag only when `data-campaign` is set, so the home form keeps its current payload.
- Alternative rejected: changing the Lambda subject by campaign. That needs a Terraform deploy for little gain.

### D4. Honor the HTTP status in the shared handler
Change the `fetch` chain so a non-2xx response goes to the error branch, and show the Lambda's `error` text when present. This fixes the false success on every form that uses `data-contact-form`, including the home form. Keep the WhatsApp fallback message.

### D5. Share image
Derive `hugo/static/media/og-assessment-aws.jpg` at 1200x630 from the creative: place the 4:5 creative centered on a navy canvas (or crop its upper part with the headline, whichever stays legible), JPEG quality tuned to at most 300 KB. Set it through the page `og_image` param and confirm `baseof.html` uses it for `og:image` and `twitter:image` (add the param fallback if it only uses the site default today).

### D6. Header CTA
Point "Diagnóstico gratuito" (desktop and mobile) to `/assessment-aws/`, same tab, without `target="_blank"`. WhatsApp stays available through the floating button.

### D7. Motion
The user asked for a modern feel after the first build. `site-motion.js` keeps `data-split-hero`, `data-reveal` and `data-batch-grid`; a new page-only `/js/assessment-motion.js` (GSAP, ScrollTrigger, SplitText, MotionPathPlugin, loaded only when `.Type` is `assessment-aws`) adds: hero intro timeline, source-to-AWS flow SVG with pulses travelling along the paths, word-masked section titles, a scrubbed step line on desktop, pointer glow on the hero, 3D tilt on the hero card, spotlight borders on cards, a magnetic primary CTA, a scroll progress bar and FAQ answer fade. CSS adds a grid backdrop, drifting blobs, a CTA shine and a rotating conic border around the form (`@property`). Everything sits inside `gsap.matchMedia` with `prefers-reduced-motion: no-preference`, pointer effects also require `(hover: hover) and (pointer: fine)`, and the CSS loops stop under `prefers-reduced-motion: reduce`. Initial hidden states are set only by JS, so the page reads fully without it.
- Alternative rejected: DrawSVG for the flow paths; it conflicts with the CSS dash animation (CSS animations override inline `stroke-dasharray`).

## Risks / Trade-offs

- ["Sem custo" depends on AWS program eligibility the page does not name] → The FAQ says the scope is confirmed in the first conversation; no funding or credit promise appears. The user confirms the wording at review.
- [Visitors already on AWS submit the form] → Audience copy and an FAQ entry route them to the general contact; the team filters by the `Ambiente` field.
- [Creative not in the repository at apply time] → Task 1.1 blocks on the file; the page can be built first and the share image added before publishing.
- [The handler fix changes behavior on the home form] → Covered by a browser test of success and error paths (mocked API) before publishing.

## Migration Plan

1. Implement locally, run `tests/site-audit.sh` and the browser QA.
2. Commit and push to `github/main` only with the user's approval; the GitHub Actions workflow deploys.
3. Verify the live page, sitemap entry and link preview.
4. Rollback: revert the commit; the header CTA returns to WhatsApp.
