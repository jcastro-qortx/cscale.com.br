# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Transição animada do modal de arquitetura AWS
Ao abrir ou fechar o modal de visualização de diagrama de arquitetura (`#diagram-modal`) em `/catalogo/`, o sistema SHALL animar suavemente a entrada e saída do backdrop e do painel do modal quando o movimento estiver habilitado, preservando o fechamento via tecla `Escape`, clique fora e foco acessível.

#### Scenario: Abertura e fechamento do modal de diagrama
- **WHEN** o visitante clica em "Ver Diagrama Completo" de uma oferta e depois fecha o modal via botão ou tecla `Escape`
- **THEN** o backdrop e o conteúdo do modal animam suavemente na abertura e concluem a animação de saída antes de restaurar `display: none` e liberar a rolagem da página
