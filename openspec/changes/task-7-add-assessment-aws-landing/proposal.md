Backlog task: TASK-7

## Why

CoreScale is launching a LinkedIn campaign for a free AWS assessment ("Assessment AWS gratuito: seu ambiente com dados reais. Sem custo e sem compromisso."). The post sends people to "the link in the comments", but the site has no page for this offer: the existing CTAs point to a generic contact form or WhatsApp. The assessment is the pre-migration Assess phase for environments that do not run on AWS yet (on-premises datacenters, VMware, Azure, Google Cloud, OCI). Visitors from the campaign need a page that explains what the assessment covers, what they receive, what it costs them (nothing) and what happens next, with a short path to request it.

## What Changes

- New public, indexed landing page at `/assessment-aws/`, built as a Hugo section with its own layout and the shared site header and footer (its own conversion section replaces the generic CTA block).
- Page narrative that mirrors the campaign creative and is focused on migration: headline, "sem custo e sem compromisso", who it is for (environments outside AWS: datacenter, VMware, Azure, Google Cloud, OCI), the four-step method (collect real data, analyze, design and cost the AWS target, decide with a migration plan), deliverables (inventory and dependencies, TCO comparison, business case, target architecture, migration waves and roadmap), what is out of scope, an FAQ, and the conversion block.
- The page does not name the AWS migration program behind the Assess and does not promise AWS funding or credits, in line with the earlier removal of direct program mentions from the site.
- Conversion through a short form (name, e-mail, phone, company, main challenge) that posts to the existing contact Lambda, tagged so the team knows the lead came from the assessment campaign, plus a secondary button to book directly in Microsoft Bookings.
- Fix the shared contact form handler so an HTTP error from the API is shown as an error instead of a false "sent" message; the new form depends on this.
- Social metadata (Open Graph and Twitter) with a share image derived from the campaign creative `criativo-linkedin-assessment-corescale.png`.
- Site entry points: the header CTA "Diagnóstico gratuito" (desktop and mobile) points to `/assessment-aws/` instead of WhatsApp.
- `tests/site-audit.sh` assertions for the new page.

Out of scope: changes to the contact Lambda or to Terraform, paid media setup, CRM automation, and the LinkedIn post itself.

## Capabilities

### New Capabilities

- `assessment-landing`: The public AWS assessment landing page: content and claims rules, lead capture by form and booking, social sharing metadata, discoverability and accessibility.

### Modified Capabilities

None. The header CTA change and the form error fix do not change requirements in the existing specs (`catalog-offers`, `home-hero-media`, `site-motion-effects`).

## Impact

- New: `hugo/content/assessment-aws/_index.md`, `hugo/layouts/assessment-aws/list.html`, `hugo/static/media/og-assessment-aws.*`.
- Modified: `hugo/layouts/partials/rd-header.html` (CTA target), `hugo/layouts/_default/baseof.html` (form handler: send `company`/`message`, honor HTTP status), `tests/site-audit.sh`.
- Backend: none. The contact Lambda already accepts `company` and `message`; campaign tagging travels inside the message text.
- Deploy: existing GitHub Actions pipeline; the page becomes part of the sitemap automatically.
