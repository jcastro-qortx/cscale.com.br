# Proposal: Destaque animado (Spotlight) e detalhes completos ao selecionar oferta no /catalogo/ (`TASK-4`)

## Why
Atualmente em `/catalogo/`, todas as 6 ofertas ficam em cards estáticos de mesma hierarquia visual e ocultam o cronograma por fases e os indicadores medidos dentro de um `<details>` estreito, além de não renderizarem `formato` e `publico` já existentes em `hugo/data/catalogo.yaml`. Quando o visitante escolhe uma oferta para avaliar com profundidade, não há destaque visual nem visão completa e estruturada da opção selecionada.

## What Changes
- Transformar cada card de oferta em `/catalogo/` em um item selecionável (`data-offer-id`, botão acessível `aria-expanded` / `aria-controls` e clique no corpo do card sem interceptar links e modal de diagrama).
- Ao selecionar uma oferta, utilizar **GSAP Flip** (`Flip.getState` -> reordenação DOM + expansão `grid-column: 1 / -1` -> `Flip.from`) para destacar a oferta no topo da grade em modo **Spotlight**, com borda/sombra elevada, atenuação sutil dos demais cards (`.is-dimmed`) e animação escalonada de entrada do painel completo de detalhes.
- Exibir no modo Spotlight todos os dados da oferta presentes em `hugo/data/catalogo.yaml`: código (`id`), vertical (`categoria_nome`), duração (`duracao`), formato (`formato`), público-alvo (`publico`), resumo, ambiente de partida, entregáveis completos, cronograma numerado por fases, indicadores medidos (métrica, metodologia e impacto), preview ampliado de arquitetura AWS com links para modal/SVG/`.drawio` (quando disponível) e CTAs de agendamento.
- Permitir alternância direta entre ofertas, fechamento via botão dedicado ou `Escape`, sincronização com os filtros de categoria e deep-link via `#oferta=<ID>` / `?oferta=<ID>`.
- Garantir acessibilidade (foco e ordem DOM preservados), comportamento instantâneo sob `prefers-reduced-motion: reduce` e exibição completa sem JavaScript (`data-catalog-enhanced`).

## Impact
- **Arquivos modificados:** `hugo/layouts/catalogo/list.html`, `hugo/layouts/_default/baseof.html`, `tests/site-audit.sh`.
- **Riscos mitigados:** conflito de `transition` CSS durante `Flip` (`.is-flipping`), overflow horizontal em viewports `390px`, sincronia entre `#diagram-modal` e `Escape`, e perda de contexto de scroll ao mover card para o topo.
