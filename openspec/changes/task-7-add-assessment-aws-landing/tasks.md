# Tasks

## 1. Assets and content

- [x] 1.1 Confirm `criativo-linkedin-assessment-corescale.png` exists at the repository root, derive `hugo/static/media/og-assessment-aws.jpg` (1200x630) from it and keep the original out of the build; verify the JPEG is ≤ 300 KB and the headline is legible at 600px wide
- [x] 1.2 Create `hugo/content/assessment-aws/_index.md` with title, meta description and `og_image`; verify `hugo` builds `/assessment-aws/` and lists it in `sitemap.xml`

## 2. Page layout

- [x] 2.1 Create `hugo/layouts/assessment-aws/list.html` with header, hero (credential line, two-tone H1, primary and Bookings CTAs, partner badge), audience, 4-step method, deliverables, out-of-scope and FAQ sections, using site tokens and `data-reveal`; verify in `hugo server` at 1440px and 390px without horizontal scroll
- [x] 2.2 Add the form section (`data-contact-form data-campaign="assessment-aws"`) with labeled fields, `autocomplete`, required name/e-mail/phone/company, optional environment select and challenge textarea, honeypot and `aria-live` status; verify the browser blocks submit when company is empty
- [x] 2.3 Review all copy against the claims rules (no program name, no guaranteed savings, no funding promise, read-only collection, estimates conditional); verify with a grep of the built page for forbidden terms (`MAP`, `garant`, `crédito`, `funding`)

## 3. Shared behavior

- [x] 3.1 In `baseof.html`, send `company` and the campaign-tagged `message` when `data-campaign` is set, and route non-2xx responses to the error branch showing the API error text; verify with Playwright request interception: 200 shows success, 400 shows error, home form payload unchanged
- [x] 3.2 Ensure `og:image` and `twitter:image` use the page `og_image` param when present; verify the built `/assessment-aws/` head has the absolute image URL and the home keeps `og-image.png`
- [x] 3.3 Point the header CTA "Diagnóstico gratuito" (desktop and mobile) to `/assessment-aws/`; verify on the home and the catalog

## 4. Audit and QA

- [x] 4.1 Extend `tests/site-audit.sh`: page exists, canonical, og image, form with `data-campaign`, Bookings link, sitemap entry, header CTA target, forbidden-claims check; verify it passes and fails when the canonical is removed
- [x] 4.2 Browser QA at 1440px and 390px (screenshots of each section, mobile menu, form states, reduced motion); record results in TASK-7 notes

## 5. Modern motion

- [x] 5.1 Add page-only `assessment-motion.js` and load it from `baseof.html` for `.Type` `assessment-aws`; hero intro, flow SVG pulses, word reveals, scrubbed step line, pointer glow, card tilt, spotlights, magnetic CTA, scroll progress, FAQ fade; verify no page errors
- [x] 5.2 Add page CSS (grid backdrop, drifting blobs, CTA shine, conic form border, FAQ marker, sticky out-of-scope box) with `prefers-reduced-motion: reduce` overrides; verify at 1440px, 390px and reduced motion: no horizontal scroll, no text left below 0.5 opacity, all steps at full opacity after scrolling
- [x] 5.3 Extend `tests/site-audit.sh` to assert the motion script is linked, built and guarded by reduced motion; verify it passes

## 6. Focused navigation

- [x] 6.1 Hide the "Serviços" dropdown and the mobile service links in `rd-header.html` when `.Type` is `assessment-aws`; add audit checks (landing without menu, home keeps it); verify at 1440px and 390px with the mobile menu open
- [x] 6.2 Add "Assessment AWS" to the main menu (desktop and mobile, active state on the landing); keep items on one line (nowrap, compact padding at 1180px, phone hidden below 1480px, collapse at 1090px); verify at 1920, 1440, 1091, 1050 and 390px on home, catalog and landing; add audit checks
