---
id: TASK-3
title: Evoluir efeitos visuais e microinterações do site com GSAP 3.15
status: Done
assignee: []
created_date: '2026-12-01 14:34'
updated_date: '2026-12-01 14:52'
labels:
  - frontend
  - gsap
  - motion
  - ux
dependencies: []
documentation:
  - openspec/changes/archive/2026-12-01-task-3-gsap-motion-upgrade/proposal.md
priority: high
type: feature
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Atualizar GSAP para 3.15.x com plugins locais gratuitos (SplitText, Flip, DrawSVG, MotionPath, TextPlugin), corrigir conflito de data-hover, refinar animações da Home (hero, jornada, bento, terminal, métricas, cases/blog), adicionar Flip no filtro de /catalogo/ e animar mockups das páginas de serviço e /the-next-shift/.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 GSAP atualizado para 3.15.x localmente com todos os plugins necessários em hugo/static/js/vendor/ e sem conflito com data-hover
- [x] #2 Home com SplitText no hero, quickTo no card de credenciais, dots clicáveis na jornada, pulso animado no tile 01, terminal assessment animado e count-up nas métricas
- [x] #3 Catálogo (/catalogo/) com transição Flip suave nos filtros de categoria e animação de abertura/fechamento do modal de diagramas
- [x] #4 Páginas internas (/msp/, /ia-generativa/, /migracao-vmware-aws/, /pagamento-boleto/, /the-next-shift/, /cases/, /blog/) com reveals e microinterações nos mockups
- [x] #5 Fallback sem JS (elementos visíveis por padrão), prefers-reduced-motion respeitado, e tests/site-audit.sh 100% aprovado
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Spec, design and implementation breakdown created in OpenSpec change task-3-gsap-motion-upgrade (openspec/changes/task-3-gsap-motion-upgrade).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Upgraded GSAP to 3.15.0 locally (gsap, ScrollTrigger, SplitText, Flip, DrawSVGPlugin, MotionPathPlugin, TextPlugin), eliminated inline data-hover style clobbering with CSS hover classes, enhanced Home choreography (SplitText hero, DrawSVG AWS smile, quickTo 3-layer credentials parallax, clickable journey progress dots + staggered chapters, Bento batch + Tile 01 MotionPath flow pulse, TextPlugin assessment terminal, snapped KPI count-ups, Cases/Blog batch), added GSAP Flip filtering and animated diagram modal to /catalogo/, and created site-motion.js for /msp/, /ia-generativa/, /migracao-vmware-aws/, /pagamento-boleto/, /the-next-shift/, /cases/, and /blog/. Verified with tests/site-audit.sh, Hugo clean build, and Playwright across desktop, mobile, reduced-motion, and no-JS.
<!-- SECTION:FINAL_SUMMARY:END -->
