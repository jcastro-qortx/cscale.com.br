---
id: TASK-8
title: 'Glint na pílula Parceiro Advanced Tier do hero, sincronizado com o badge'
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-05 13:33'
updated_date: '2026-12-05 13:33'
labels:
  - frontend
  - motion
dependencies:
  - TASK-5
priority: medium
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Varredura diagonal de luz na pílula do hero da home, em sequência com o shine do badge (TASK-5). Aprovado pelo owner.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Glint diagonal recortado no border-radius da pílula, texto legível, sem layout shift
- [x] #2 Pílula e badge em sequência no mesmo ciclo; pausa fora da viewport
- [x] #3 prefers-reduced-motion sem animação; sem JS pílula normal; zero erros de console
- [ ] #4 site-audit e hugo --minify sem avisos; deploy verificado em produção
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Direto, sem OpenSpec (ajuste visual pequeno). Overlay .hero-credential-shine + timeline GSAP compartilhada com o badge (pílula em 0s, badge em 0.5s, repeatDelay 5.1s), pausa quando #topo sai da viewport. Verificado localmente: site-audit OK, hugo --minify sem warnings, Playwright 1440x900, 390x844, reduced-motion e sem JS sem erros de console. docs/screenshots/task-5/ mantido: referenciado nas notas da TASK-5.
<!-- SECTION:NOTES:END -->
