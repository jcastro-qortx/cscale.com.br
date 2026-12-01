## 1. Template & CSS
- [x] 1.1 Atualizar `hugo/layouts/_default/baseof.html` com estilos de spotlight (`.cat-card.is-selected`, `.cat-card.is-dimmed`, `.cat-grid[data-catalog-enhanced="true"]` e layout responsivo sem overflow em 390px).
- [x] 1.2 Refatorar `hugo/layouts/catalogo/list.html` para renderizar estado compacto + painel completo `.cat-card-full-details` (formato, público-alvo, entregáveis, fases numeradas, indicadores medidos, diagrama AWS quando houver e CTAs), preservando acessibilidade (`aria-expanded`, `aria-controls`) e fallback sem JS.

## 2. GSAP Flip Spotlight & Interações
- [x] 2.1 Implementar seleção/alternância/fechamento com `GSAP Flip` (`Flip.getState` -> reordenação DOM `data-order` -> `Flip.from`), entrada escalonada de `[data-detail-block]`, scroll suave e suporte a `prefers-reduced-motion`.
- [x] 2.2 Integrar seleção com filtros de categoria, tecla `Escape` (respeitando prioridade do `#diagram-modal`) e deep-link `#oferta=<ID>` / `?oferta=<ID>`.

## 3. Auditoria, Testes e Deploy
- [x] 3.1 Estender `tests/site-audit.sh` com asserções de spotlight/detalhes completos no catálogo e rodar build Hugo + auditoria.
- [x] 3.2 Validar em Playwright headless (desktop `1440x900`, mobile `390x844`, `prefers-reduced-motion: reduce`, `no-js`) incluindo seleção, alternância, filtro, modal, Escape, deep-link e zero overflow.
- [x] 3.3 Arquivar OpenSpec (`openspec archive`), concluir `TASK-4`, commitar/subir na `main` e confirmar produção em `https://corescale.com.br/catalogo/`.
