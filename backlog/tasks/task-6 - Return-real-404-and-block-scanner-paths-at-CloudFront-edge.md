---
id: TASK-6
title: Return real 404 and block scanner paths at CloudFront edge
status: In Progress
assignee:
  - claude
created_date: '2026-12-03 09:14'
updated_date: '2026-12-03 09:20'
labels:
  - security
  - infra
dependencies: []
priority: high
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scanners hitting /wp-admin, /.env, *.php etc. receive soft-200 home page because CloudFront maps 403 -> /index.html with 200. Return branded 404 page and block scanner paths in the viewer-request CloudFront Function.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Hugo emits branded noindex 404.html
- [ ] #2 CloudFront maps 403 and 404 to /404.html with HTTP 404
- [ ] #3 Scanner paths (wp-*, *.php, /.env, /.git, etc.) return 404 at edge without origin hit
- [ ] #4 Real site pages and assets still return 200 in production
- [ ] #5 Terraform plan only touches the function and distribution error responses; applied and deployed via Actions
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add hugo/layouts/404.html + noindex/title in baseof. 2. CloudFront Function blocks scanner regex with edge 404. 3. Error responses 403/404 -> /404.html (404, TTL 60). 4. Terraform: no state existed (local backend, state lost); imported distribution, function and dependencies into scratch state, targeted plan. 5. Push, wait deploy, apply, verify with curl.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Terraform has no remote backend and no local state exists anywhere; imported aws_s3_bucket.website, OAC, response headers policy, ACM cert, function and distribution into a scratch state. Targeted plan: 0 add, 2 change in-place (function code/comment, distribution custom_error_response), 0 destroy. No other drift on the distribution. /catalogo/gtm.js: GTM snippet uses absolute https://www.googletagmanager.com/gtm.js; the 'gtm.js' string literal in inline JS is picked up by naive crawlers, not a real relative reference. No code change needed.
<!-- SECTION:NOTES:END -->
