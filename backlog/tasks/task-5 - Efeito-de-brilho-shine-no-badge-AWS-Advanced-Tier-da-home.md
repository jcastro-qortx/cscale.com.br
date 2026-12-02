---
id: TASK-5
title: Efeito de brilho (shine) no badge AWS Advanced Tier da home
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-02 12:43'
labels:
  - frontend
  - motion
dependencies: []
priority: medium
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Adicionar varredura diagonal de luz (glint especular) mascarada pelo formato do badge AWS Partner Advanced Tier no card de Credenciais da home, com glow laranja sutil. Sem conflito com o parallax quickTo, pausa fora da viewport, respeita prefers-reduced-motion e fallback sem JS.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Glint diagonal mascarado ao formato do badge (sem retângulo sobre áreas transparentes)
- [ ] #2 Toca na entrada do hero, repete a cada ~5-7s e ao hover/focus do card de credenciais
- [ ] #3 Pausa fora da viewport (ScrollTrigger) e não conflita com parallax [data-cred-layer]
- [ ] #4 prefers-reduced-motion e sem JS: badge visível, sem animação, sem erros de console
- [ ] #5 site-audit.sh e hugo --minify sem avisos; deploy verificado em produção
<!-- AC:END -->
