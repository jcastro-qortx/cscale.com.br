---
id: TASK-7
title: Landing page de Assessment AWS gratuito (/assessment-aws/)
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-04 15:21'
updated_date: '2026-12-05 00:44'
labels:
  - frontend
  - marketing
  - landing
dependencies: []
documentation:
  - openspec/changes/task-7-add-assessment-aws-landing/proposal.md
priority: high
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Criar landing page pública e indexada em /assessment-aws/ para a campanha de LinkedIn 'Assessment AWS gratuito: seu ambiente com dados reais'. A página explica o assessment (migração/modernização e otimização de ambientes já na AWS), seus entregáveis e limites, e converte por formulário curto na Lambda de contato existente mais agendamento direto no Microsoft Bookings. Visual alinhado ao criativo e ao site (navy, laranja, Manrope/JetBrains Mono).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Página /assessment-aws/ publicada, indexada, no sitemap e com header e footer do site
- [x] #2 Formulário envia nome, e-mail, telefone, empresa e desafio para a Lambda de contato, identificando a campanha, e mostra erro real quando a API recusa
- [x] #3 CTA secundário abre o Microsoft Bookings da CoreScale
- [x] #4 Metadados sociais (og/twitter) com imagem derivada do criativo da campanha
- [x] #5 Copy sem promessas de economia garantida, certificação ou funding AWS não confirmado
- [x] #6 tests/site-audit.sh cobre a nova página e passa; QA desktop e mobile realizado
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Progress (claude): 9/10 tasks. /assessment-aws/ built (indexed, sitemap, canonical, header/footer; own conversion section replaces rd-cta). Form sends company + '[Assessment AWS] Ambiente: ... Desafio: ...' message; shared handler now honors HTTP status (verified with Playwright interception: 200 success, 400 shows API error, home payload unchanged). Header CTA 'Diagnóstico gratuito' -> /assessment-aws/. QA 1440/390/reduced motion: no horizontal scroll, reveals visible, no page errors, mobile menu opens/closes (Escape). site-audit extended; passes with og image present, fails on missing canonical. BLOCKED: task 1.1 needs criativo-linkedin-assessment-corescale.png at repo root to generate media/og-assessment-aws.jpg; site-audit fails (and CI would block deploy) until then.

Share image: og-assessment-aws.jpg 1200x630, 80 KB, cropped from the creative's headline area (y 745-1312), legible at 600px. Original PNG stays at repo root, outside hugo/static, not in build. tests/site-audit.sh: OK. openspec tasks 10/10.

Motion layer added on user request ("bem moderna"): page-only hugo/static/js/assessment-motion.js + page CSS; see design D7 and tasks 5.x. QA Playwright 1440/390/reduced motion: 0 page errors, no horizontal scroll, 0 text below 0.5 opacity, steps full opacity at end. site-audit OK.

Published 2026-12-05: commit 6115e48 rebased on github/main (resolved site-audit conflict with TASK-6 404 block, kept both). GitHub Actions run success. Live: /assessment-aws/ 200, og image 200, sitemap entry, header CTA -> /assessment-aws/ on home. Creative PNG left untracked at repo root.

Focused nav: Serviços dropdown and mobile service links hidden on /assessment-aws/ only (rd-header $showServices). Audit checks added; QA desktop + mobile menu OK, home keeps dropdown.

Main menu link 'Assessment AWS' on all pages (desktop + mobile, active state); header fit fixes: nowrap items, compact <=1180px, phone hidden <=1480px, collapse <=1090px. QA 1920/1440/1091/1050/390 on home, catalogo, landing.
<!-- SECTION:NOTES:END -->
