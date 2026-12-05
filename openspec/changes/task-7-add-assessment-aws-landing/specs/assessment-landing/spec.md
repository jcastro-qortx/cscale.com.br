# Spec Delta

## Purpose

Defines the public landing page for CoreScale's free pre-migration AWS assessment: what the page must say and must not promise, how visitors request the assessment, and how the page is shared, found and used on any device.

## ADDED Requirements

### Requirement: Public assessment landing page
The site SHALL publish a landing page at `/assessment-aws/` that uses the shared site header and footer; its own conversion section replaces the generic site CTA block. The page SHALL be indexable, SHALL appear in the sitemap, and SHALL have a canonical URL, a title and a meta description specific to the free AWS assessment.

#### Scenario: Visitor opens the campaign link
- **WHEN** a visitor opens `https://corescale.com.br/assessment-aws/`
- **THEN** the page loads with the site header and navigation, a headline about the free AWS assessment, and a visible primary call to action above the fold on desktop and mobile

#### Scenario: Search engines can find the page
- **WHEN** the site is built
- **THEN** `/assessment-aws/` is listed in `sitemap.xml`, has no `noindex` directive, and declares `<link rel="canonical" href="https://corescale.com.br/assessment-aws/">`

### Requirement: Content explains a migration assessment
The page SHALL present the assessment as a pre-migration assessment for environments that do not run on AWS yet, and SHALL explain, in Brazilian Portuguese: who it is for (companies running workloads in their own datacenter, VMware, Azure, Google Cloud or OCI that plan to migrate or modernize on AWS), the method in four steps (collect real data from the current environment, analyze it, design and cost the AWS target, decide with a migration plan), the deliverables, what is outside the free scope, and the next step after the request. The page SHALL state that the assessment has no cost and no commitment for the client. The page SHALL NOT present the assessment as an optimization service for workloads already on AWS.

#### Scenario: Visitor wants to know what they receive
- **WHEN** a visitor reads the deliverables section
- **THEN** it lists an inventory of servers and dependencies based on collected data, a cost comparison between the current environment and AWS, a business case, a target AWS architecture, and a migration plan in waves

#### Scenario: Visitor checks the limits
- **WHEN** a visitor reads the scope section
- **THEN** it states that the migration itself, changes to the environment, penetration tests and formal compliance audits are not part of the free assessment

#### Scenario: Visitor already on AWS
- **WHEN** a visitor whose workloads already run on AWS reads the audience section
- **THEN** the page makes clear that this assessment targets environments that will be migrated to AWS

### Requirement: Claims stay within verifiable statements
The page SHALL NOT promise a fixed savings percentage, guaranteed savings, a certification, a compliance attestation, or AWS funding, credits or program approval, and SHALL NOT name the AWS migration program by name. Any savings, TCO or business case figure SHALL be described as an estimate that depends on the client's data. Data collection in the client environment SHALL be described as read-only.

#### Scenario: Audit of the published copy
- **WHEN** the built page is checked for claims
- **THEN** it contains no phrase that guarantees savings, promises AWS funding or credits, or names the AWS migration program, and it describes data collection as read-only

### Requirement: Lead capture by form
The page SHALL offer a form with required name, e-mail, phone and company fields and an optional main-challenge field, plus the existing honeypot. On submit, the page SHALL send the data to the existing contact API and identify the lead as coming from the AWS assessment campaign. The page SHALL show a success message only when the API accepts the request, and SHALL show an error with an alternative contact path when the API rejects it or the network fails.

#### Scenario: Successful request
- **WHEN** a visitor fills the required fields with valid values and submits
- **THEN** the contact API receives name, e-mail, phone, company and a message that starts with the assessment campaign tag, and the page shows a success message

#### Scenario: API rejects the request
- **WHEN** the contact API answers with an HTTP error status
- **THEN** the page shows an error message with the WhatsApp alternative and does not show the success message

#### Scenario: Missing required field
- **WHEN** a visitor submits without the company field
- **THEN** the browser blocks the submit and points to the empty field, and no request is sent

### Requirement: Direct booking alternative
The page SHALL offer a secondary call to action that opens CoreScale's Microsoft Bookings page in a new tab.

#### Scenario: Visitor prefers to book a time
- **WHEN** a visitor activates the booking call to action
- **THEN** the CoreScale Microsoft Bookings page opens in a new tab and the landing page stays open

### Requirement: Social sharing metadata
The page SHALL declare Open Graph and Twitter Card metadata with a title, a description and an absolute image URL. The share image SHALL be derived from the campaign creative and SHALL be at most 300 KB.

#### Scenario: Link preview on LinkedIn
- **WHEN** the page URL is pasted in a LinkedIn post or comment
- **THEN** the preview shows the page title, the description and the campaign-derived image

### Requirement: Site entry point
The header call to action "Diagnóstico gratuito", on desktop and in the mobile menu, SHALL link to `/assessment-aws/`.

#### Scenario: Visitor clicks the header CTA on any page
- **WHEN** a visitor activates "Diagnóstico gratuito" in the header
- **THEN** the browser navigates to `/assessment-aws/`

### Requirement: Accessible and responsive page
Every form field SHALL have an associated label and appropriate `autocomplete`, the form status SHALL be announced through a polite live region, and the page SHALL have no horizontal scroll at 390px width. Decorative motion SHALL respect `prefers-reduced-motion`.

#### Scenario: Mobile visitor
- **WHEN** a visitor opens the page on a 390px-wide phone
- **THEN** all content fits the width without horizontal scroll and the form fields and buttons are usable by touch

#### Scenario: Screen reader user submits the form
- **WHEN** a screen reader user submits the form
- **THEN** the sending, success or error status is announced

### Requirement: Modern motion layer
The landing page SHALL use a page-specific motion layer (`/js/assessment-motion.js`, on top of the shared `site-motion.js`) for the hero intro, an animated source-to-AWS flow diagram, section title reveals, a scroll-linked step line, card spotlights, a pointer-reactive hero, a magnetic primary CTA, a scroll progress bar and an animated form border. All content MUST stay visible and usable without JavaScript, and every effect MUST be disabled when the visitor prefers reduced motion. Pointer effects MUST run only on devices with a fine pointer.

#### Scenario: Visitor with reduced motion
- **WHEN** a visitor with `prefers-reduced-motion: reduce` opens the page
- **THEN** all content is visible at full opacity, without transforms, scroll scrubs or looping animations

#### Scenario: Visitor scrolls through the steps on desktop
- **WHEN** a desktop visitor scrolls through "Como funciona"
- **THEN** the step line fills with the scroll and each step becomes fully visible as the line reaches it, and all steps are fully visible at the end of the section

#### Scenario: Touch device
- **WHEN** the page is opened on a touch device
- **THEN** no pointer-driven effect (glow, tilt, spotlight, magnetic CTA) runs and the page has no horizontal scroll

### Requirement: Focused navigation
The landing page SHALL render the shared header without the "Serviços" dropdown (desktop) and without the service links (mobile menu), so campaign visitors are not pulled to other offers. Other pages MUST keep the full menu.

#### Scenario: Visitor opens the landing menu
- **WHEN** a visitor views the header or opens the mobile menu on `/assessment-aws/`
- **THEN** no "Serviços" entry or service page link is shown, while Home, Catálogo, Cases, Blog, Contato and the CTA remain

### Requirement: Main menu link
Every page that uses the shared header SHALL list "Assessment AWS" in the main desktop menu and "Assessment AWS gratuito" in the mobile menu, linking to `/assessment-aws/`, with `aria-current="page"` on the landing. Desktop menu items MUST stay on one line; the phone number hides below 1480px and the desktop menu collapses into the mobile menu at 1090px or less.

#### Scenario: Visitor on a laptop screen
- **WHEN** a visitor opens any page at 1091px to 1440px wide
- **THEN** every menu item fits on one line and the "Diagnóstico gratuito" button stays inside the viewport
