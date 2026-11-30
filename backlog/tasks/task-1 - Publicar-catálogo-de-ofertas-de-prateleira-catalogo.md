---
id: TASK-1
title: Publicar catálogo de ofertas de prateleira (/catalogo/)
status: Done
assignee: []
created_date: '2026-11-25 01:44'
updated_date: '2026-11-30 17:53'
labels:
  - site
  - catalogo
  - comercial
dependencies: []
documentation:
  - >-
    openspec/changes/archive/2026-11-30-task-1-add-corescale-catalog-offers/proposal.md
priority: high
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Criar a página /catalogo/ no site CoreScale com 6 ofertas de escopo fechado (SEC-ASSESS, WAR-EXPRESS, AI-ASSESS, AI-RAG, AI-EXTRACT, AI-AGENT), filtros por categoria e CTAs contextualizados. Especificação técnica e tarefas de implementação no change OpenSpec vinculado.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Página /catalogo/ publicada com as 6 ofertas aprovadas
- [x] #2 Filtros Todos, Segurança, Arquitetura, FinOps e IA Aplicada funcionam em desktop e mobile
- [x] #3 Cada card mostra prazo estimado, público-alvo, escopo por fases e indicadores
- [x] #4 CTAs levam ao WhatsApp e ao formulário de contato com contexto da oferta
- [x] #5 Conteúdo comercial (ofertas, prazos, créditos AWS) aprovado pelo João antes da publicação
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Spec and implementation tasks: OpenSpec change task-1-add-corescale-catalog-offers (openspec/changes/task-1-add-corescale-catalog-offers). Change moved here from Tony bot home on 2026-11-25; not applied yet.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Página /catalogo/ publicada com sucesso contendo as 6 ofertas fechadas de prateleira da CoreScale (SEC-ASSESS, WAR-EXPRESS, AI-ASSESS, AI-RAG, AI-EXTRACT, AI-AGENT). Filtros interativos por vertical, CTAs com roteamento contextualizado para WhatsApp e contato, layout responsivo e acessível WCAG. Suite tests/site-audit.sh 100% aprovada. Change OpenSpec arquivado em openspec/changes/archive/2026-11-30-task-1-add-corescale-catalog-offers e especificação canônica catalog-offers sincronizada em openspec/specs/catalog-offers/spec.md.
<!-- SECTION:FINAL_SUMMARY:END -->
