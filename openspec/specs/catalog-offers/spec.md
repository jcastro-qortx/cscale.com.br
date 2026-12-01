# catalog-offers Specification

## Purpose
Fornecer um catálogo público, responsivo e interativo de ofertas fechadas de prateleira da CoreScale na rota `/catalogo/`, permitindo aos decisores técnicos e executivos avaliar escopo, fases, entregáveis, prazos e métricas auditáveis em Segurança AWS, Well-Architected Review (WAR) e IA Aplicada.

## Requirements

### Requirement: Navegação e listagem de ofertas estruturadas
O sistema SHALL disponibilizar a página `/catalogo/` contendo a lista completa de ofertas de prateleira da CoreScale categorizadas por verticais de negócio.

#### Scenario: Visualização inicial do catálogo
- **WHEN** o usuário acessa a URL `/catalogo/`
- **THEN** o sistema exibe o título institucional, a descrição das ofertas de prateleira e a lista completa de cards contendo escopo, duração típica, público-alvo e entregáveis.

### Requirement: Filtragem dinâmica por vertical técnica
O sistema SHALL permitir ao usuário filtrar as ofertas exibidas em tempo real por categoria sem recarregar a página, utilizando transições suaves de reposicionamento via `GSAP Flip` quando o movimento estiver habilitado e alternância instantânea quando `prefers-reduced-motion: reduce` estiver ativo ou sem JavaScript de animação.

#### Scenario: Filtro por vertical específica
- **WHEN** o usuário clica no botão de filtro de categoria (ex.: "IA Aplicada" ou "Segurança")
- **THEN** o sistema registra as posições atuais dos cards com `Flip.getState` quando o movimento estiver habilitado, exibe apenas os cards correspondentes à categoria selecionada, oculta os demais e reposiciona suavemente os cards visíveis no grid com `Flip.from`, mantendo os atributos `aria-selected` sincronizados

#### Scenario: Filtro com movimento reduzido
- **WHEN** o usuário filtra uma categoria com `prefers-reduced-motion: reduce` ativo
- **THEN** o sistema exibe imediatamente apenas os cards correspondentes à categoria selecionada e oculta os demais sem transição animada

#### Scenario: Retorno à visualização global
- **WHEN** o usuário clica no filtro "Todos"
- **THEN** o sistema reexibe todas as ofertas disponíveis no catálogo, animando a reentrada suave dos cards ocultos quando o movimento estiver habilitado

### Requirement: Conversão contextualizada com pré-preenchimento
Cada card de oferta SHALL fornecer canais diretos de contato (WhatsApp e formulário de avaliação) com parâmetros identificadores do produto selecionado.

#### Scenario: Acionamento de contato via WhatsApp
- **WHEN** o visitante clica no botão de agendamento de uma oferta específica
- **THEN** o link do WhatsApp é aberto com mensagem pré-definida contendo o nome e o código da oferta correspondente.

### Requirement: Acessibilidade e conformidade semântica
A página de catálogo SHALL manter conformidade com os padrões de acessibilidade WCAG, suporte a navegação por teclado e semântica estruturada.

#### Scenario: Navegação acessível por teclado
- **WHEN** um usuário navega utilizando a tecla Tab
- **THEN** o foco visual percorre sequencialmente os filtros de categoria e os botões de ação dos cards sem armadilhas de teclado.

### Requirement: Transição animada do modal de arquitetura AWS
Ao abrir ou fechar o modal de visualização de diagrama de arquitetura (`#diagram-modal`) em `/catalogo/`, o sistema SHALL animar suavemente a entrada e saída do backdrop e do painel do modal quando o movimento estiver habilitado, preservando o fechamento via tecla `Escape`, clique fora e foco acessível.

#### Scenario: Abertura e fechamento do modal de diagrama
- **WHEN** o visitante clica em "Ver Diagrama Completo" de uma oferta e depois fecha o modal via botão ou tecla `Escape`
- **THEN** o backdrop e o conteúdo do modal animam suavemente na abertura e concluem a animação de saída antes de restaurar `display: none` e liberar a rolagem da página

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
