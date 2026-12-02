---
id: TASK-5
title: Efeito de brilho (shine) no badge AWS Advanced Tier da home
status: Done
assignee:
  - '@claude'
created_date: '2026-12-02 12:43'
updated_date: '2026-12-02 12:48'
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
- [x] #1 Glint diagonal mascarado ao formato do badge (sem retângulo sobre áreas transparentes)
- [x] #2 Toca na entrada do hero, repete a cada ~5-7s e ao hover/focus do card de credenciais
- [x] #3 Pausa fora da viewport (ScrollTrigger) e não conflita com parallax [data-cred-layer]
- [x] #4 prefers-reduced-motion e sem JS: badge visível, sem animação, sem erros de console
- [x] #5 site-audit.sh e hugo --minify sem avisos; deploy verificado em produção
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementado direto (sem OpenSpec, ajuste visual pequeno). Commit fb7f1db em main; Actions run https://github.com/jcastro-qortx/cscale.com.br/actions/runs/46884709990 success. Verificação: tests/site-audit.sh OK; hugo --minify 0 warnings; Playwright 1440x900 e 390x844 mid-sweep, reduced-motion (overlay display:none, sem animação) e no-js (faixa fora do badge) sem erros de console; hover re-dispara a varredura; timeline pausada fora da viewport. Produção serve /, /css/cinematic.css e /js/cinematic.js (200) com cred-badge-shine. Screenshots em docs/screenshots/task-5/.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Badge AWS Advanced Tier da home ganhou glint diagonal mascarado ao alpha do PNG (CSS mask-image) e glow laranja suave, via timeline GSAP em gsap.matchMedia(prefers-reduced-motion: no-preference): entrada do hero, repete a cada ~6.7s, replay em hover/focus do card, pausa fora da viewport. Anima só background-position e filter, sem conflito com o parallax quickTo em [data-cred-layer]. Pílula do hero não alterada (opcional).
<!-- SECTION:FINAL_SUMMARY:END -->
