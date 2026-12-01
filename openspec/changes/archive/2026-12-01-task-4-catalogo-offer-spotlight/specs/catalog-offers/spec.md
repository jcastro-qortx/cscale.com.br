## ADDED Requirements

### Requirement: Seleção de oferta em destaque (Spotlight) com detalhamento completo
A página `/catalogo/` SHALL permitir que o visitante selecione qualquer oferta para destacá-la em largura total (`Spotlight`) com transição `GSAP Flip` quando o movimento estiver habilitado, revelando todos os detalhes estruturados da opção selecionada enquanto mantém acesso rápido às demais ofertas.

#### Scenario: Seleção de oferta com animação GSAP Flip
- **WHEN** o visitante clica em um card de oferta ou no botão de detalhamento da oferta (com movimento habilitado)
- **THEN** o sistema registra o estado atual dos cards com `Flip.getState`, posiciona a oferta selecionada em destaque em largura total no topo do grid com borda de foco e atenua sutilmente os demais cards visíveis, anima a transição via `Flip.from` e revela com entrada escalonada todos os metadados (`formato`, `publico`, `duracao`, `categoria_nome`), `resumo`, `partida`, `entregaveis`, `fases` numeradas, `indicadores` medidos, diagrama AWS (quando existir) e CTAs

#### Scenario: Alternância, fechamento e sincronização com filtros e teclado
- **WHEN** uma oferta está em destaque e o visitante clica em outra oferta, no botão de fechar destaque, pressiona `Escape` (com modal fechado) ou muda para uma categoria incompatível
- **THEN** o sistema alterna suavemente para a nova oferta ou restaura o grid original em ordem e foco adequados, mantendo `aria-expanded` e o hash `#oferta=<ID>` sincronizados

#### Scenario: Deep-link direto para oferta selecionada
- **WHEN** o visitante acessa `/catalogo/#oferta=AI-RAG` (ou `?oferta=AI-RAG`)
- **THEN** a oferta correspondente é destacada automaticamente em modo Spotlight com seus detalhes completos visíveis

#### Scenario: Seleção em movimento reduzido e fallback sem JavaScript
- **WHEN** `prefers-reduced-motion: reduce` está ativo ou JavaScript está desabilitado
- **THEN** sob movimento reduzido o destaque e todos os detalhes alternam instantaneamente sem animações, e sem JavaScript todos os detalhes completos de cada oferta permanecem visíveis por padrão no HTML
