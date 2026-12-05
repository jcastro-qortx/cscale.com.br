---
id: TASK-8
title: 'Glint na pílula Parceiro Advanced Tier do hero, sincronizado com o badge'
status: Done
assignee:
  - '@claude'
created_date: '2026-12-05 13:33'
updated_date: '2026-12-05 13:35'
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
- [x] #4 site-audit e hugo --minify sem avisos; deploy verificado em produção
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Direto, sem OpenSpec (ajuste visual pequeno). Overlay .hero-credential-shine + timeline GSAP compartilhada com o badge (pílula em 0s, badge em 0.5s, repeatDelay 5.1s), pausa quando #topo sai da viewport. Verificado localmente: site-audit OK, hugo --minify sem warnings, Playwright 1440x900, 390x844, reduced-motion e sem JS sem erros de console. docs/screenshots/task-5/ mantido: referenciado nas notas da TASK-5.

Commit 4c61446 em main; run https://github.com/jcastro-qortx/cscale.com.br/actions/runs/47525669060 success. Produção (corescale.com.br) serve o glint; Playwright em produção (desktop, mobile, reduced-motion, sem JS) sem erros de console.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Pílula do hero ganhou glint diagonal recortado no border-radius, com borda laranja sutil, em sequência com o badge (ciclo ~6.7s), pausado fora da viewport, desativado em reduced-motion e invisível sem JS.
<!-- SECTION:FINAL_SUMMARY:END -->
