---
id: TASK-4
title: >-
  Destaque animado (Spotlight) e painel completo de detalhes ao selecionar
  oferta no /catalogo/
status: Done
assignee: []
created_date: '2026-12-01 15:01'
updated_date: '2026-12-01 15:05'
labels:
  - frontend
  - gsap
  - catalogo
dependencies: []
documentation:
  - >-
    openspec/changes/archive/2026-12-01-task-4-catalogo-offer-spotlight/proposal.md
priority: high
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Adicionar seleção interativa de ofertas em /catalogo/ usando GSAP Flip para destacar o card escolhido em largura total, exibir todos os detalhes (formato, público-alvo, entregáveis, fases numeradas, indicadores medidos, diagrama AWS e CTAs), escurecer sutilmente cards secundários, sincronizar filtros/Esc/deep-link (#oferta=ID) e manter fallback acessível sem JS e com prefers-reduced-motion.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Ao selecionar uma oferta em /catalogo/, o card é destacado em posição de spotlight (largura total) com transição GSAP Flip suave
- [x] #2 O card em destaque exibe todos os detalhes completos da oferta: formato, público-alvo, resumo, ambiente de partida, entregáveis, cronograma por fases, indicadores medidos, diagrama AWS (quando disponível) e CTAs
- [x] #3 É possível alternar diretamente para outra oferta, fechar o destaque via botão ou tecla Escape, e compartilhar/abrir via #oferta=ID
- [x] #4 Filtros de categoria, modal de diagrama, acessibilidade (teclado/ARIA), prefers-reduced-motion e fallback sem JS funcionam sem regressões
- [x] #5 tests/site-audit.sh, build Hugo e suíte Playwright (desktop, mobile, reduced-motion, no-js) aprovados 100%
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Spotlight interativo com GSAP Flip implementado em /catalogo/: seleção destaca a oferta em largura total no topo do grid, atenua cards secundários, exibe todos os detalhes (formato, público-alvo, entregáveis, fases numeradas, indicadores medidos, diagrama AWS e CTAs), suporta troca direta entre ofertas, filtros, Escape e #oferta=ID, com fallback completo sem JS e em prefers-reduced-motion.
<!-- SECTION:FINAL_SUMMARY:END -->
