---
name: messaging-offer-architecture
description: >
  Create a client-facing Messaging and Offer Architecture document that translates competitive
  white space findings into persona-specific messaging, funnel-stage content mapping, proof
  asset inventory, and conversion offer design. Produces a branded Impactable .docx.
  Third onboarding diagnostic, built AFTER competitive white space and audience design.
  Trigger on: 'messaging architecture,' 'offer architecture,' 'messaging framework,' 'what do
  we say,' 'messaging strategy,' 'offer design,' 'content mapping,' 'message map,' 'funnel
  messaging,' 'conversion offer,' 'build the messaging for [client],' 'what is the offer,'
  'what should the CTA be,' 'what content do we need,' 'map the messaging.'
  NOT the creative direction brief (execution specs). NOT ad copy. NOT the strategy doc.
---

# Messaging and Offer Architecture Skill

## What This Produces

A branded Impactable .docx (6-10 pages) that gives the client a validated messaging framework
before creative is produced. Every messaging decision traces to a white space finding.

Output: `/mnt/user-data/outputs/[ClientName]_Messaging_Offer_Architecture.docx`

## Prerequisites

**Required:** Competitive White Space — provides gaps, saturated messaging, UVP direction.
Do not build messaging without this.

**Recommended:** Targeting Worksheet (persona definitions), Ecosystem Audit (proof asset
inventory, TLA viability), Company Recon (differentiators, buyer profiles).

## Runtime Doctrine Lookups

Query `Impactable Agent:search_impactable_knowledgebase` before building:
- "messaging framework hooks pain points funnel stage"
- "conversion offer lead gen form low friction CTA"
- "creative formats audience alignment cold warm"

Key principles to enforce:
- Trust-before-CTA: awareness earns trust, trust earns the ask
- Data/specifics beat generics in headlines
- Persona-specific BOF offers (different asks per buying role)
- Lead gen form offers must be worth paying for
- Proof-first for warm audiences, problem-framing for cold
- Forms: 4 or fewer fields

## Workflow

1. Read competitive white space findings, persona definitions, ecosystem audit, intake form
2. Fetch client website for current messaging and content themes
3. Run knowledge hub lookups
4. Build the document

## Document Structure (7 Sections)

### Title Page
Client name, "Messaging and Offer Architecture," Impactable branding, date.

### Section 1: Positioning Foundation

**Core Positioning Statement** (1-2 sentences from white space UVP direction)

**What the Market Is Saying — Avoid** (4-6 bullets from saturated messaging)

**What Nobody Is Saying — Own** (3-5 bullets from white space gaps → these become pillars)

**Callout:** "If a competitor could say the same thing and it would still be true, it is not
positioning. It is table stakes."

### Section 2: Messaging Pillars

3-5 pillars, each derived from a white space gap. Per pillar:

| Element | Detail |
|---------|--------|
| Pillar name | [Concise label] |
| White space it owns | [Which gap] |
| Why it resonates | [Buyer problem it addresses] |
| Proof available | [Existing evidence] |
| Proof needed | [Marked with [To Build]] |
| Cold hook | [Problem-framing angle for unaware audiences] |
| Warm hook | [Proof angle for engaged audiences] |

Hooks are directional angles, not finished ad copy.

### Section 3: Persona Message Map

For each persona (2-4, from targeting worksheet):

| Dimension | Detail |
|-----------|--------|
| Role / Title | [From targeting worksheet] |
| What they own | [Budget, team, outcomes measured on] |
| What they worry about | [Top 2-3 concerns] |
| What earns attention | [Problem-framing angle for their world] |
| What earns trust | [Proof format: data, case studies, peer validation] |
| What earns the click | [Offer aligned to their decision role] |
| Lead pillar | [Which pillar matters most to them] |

### Section 4: Funnel-Stage Message Map

**Unaware → Aware (Cold)**
Goal: earn attention. Problem-framing, new perspective, pattern interrupt.
Formats: Video, TLAs, single image. No case studies, no demo CTAs.

**Aware → Engaged (Warm Retargeting)**
Goal: build credibility. Proof-first: results, case studies, expert validation.
Formats: Document Ads, case study images, video testimonials. No hard sells.

**Engaged → Converting (High-Intent)**
Goal: make the ask. Specific offer, low friction.
Formats: Lead Gen Forms, conversation ads, landing page. No awareness content.

**In-Pipeline → Closed (Deal Acceleration)** [if applicable]
Goal: stay visible. Remove late-stage objections. Onboarding ease, risk removal.
Formats: Spotlight Ads, text ads, targeted reassurance content.

### Section 5: Proof Asset Inventory

| Asset Type | Exists? | Details | Pillar | Stage |
|-----------|---------|---------|--------|-------|
| Case study | Y/N | [Brief] | [#] | MOF/BOF |
| Video testimonial | Y/N | [Who] | [#] | MOF |
| Data/benchmarks | Y/N | [What] | [#] | TOF/MOF |
| Third-party validation | Y/N | [Awards, press] | [#] | MOF |
| Founder content (TLA) | Y/N | [Viability] | [#] | TOF |
| Gated resource | Y/N | [Type] | [#] | MOF/BOF |
| Product demo | Y/N | [Format] | [#] | BOF |

**Priority to build:** Top 2-3 missing assets that would most strengthen the framework.

### Section 6: Conversion Offer Design

**Primary Offer:**
- What: [Specific — "30-Min Strategy Assessment" not "Contact Us"]
- Why: [Low friction, high perceived value]
- For whom: [Which personas]
- Format: [Lead Gen Form / landing page / calendar]
- Fields: [Minimal — name, email, company, one qualifier max]

**Persona-Specific Offers** (if distinct buying roles):

| Persona | Offer | Why This Offer | Format |
|---------|-------|---------------|--------|
| [Executive] | [ROI/business case] | [Needs internal justification] | [LGF] |
| [Operator] | [Walkthrough/demo] | [Wants to see it in context] | [LGF] |
| [Technical] | [Docs/compliance brief] | [Researches before engaging] | [Download] |

**Offer test:** Would the prospect pay for this? Can it be delivered in 48 hours?
Does the form have 4 or fewer fields? Does it start a conversation, not close a deal?

### Section 7: Summary Reference

| Element | Decision |
|---------|---------|
| Core position | [One sentence] |
| Lead pillar (cold) | [Name + angle] |
| Lead pillar (warm) | [Name + angle] |
| Primary offer | [Name + format] |
| Strongest proof | [Best existing asset] |
| Biggest proof gap | [What to build first] |
| TLA viable? | [Yes/No] |
| Tone | [2-3 words] |

## Writing Rules

- Client-facing, consultative. Written for a CMO/VP validating messaging direction.
- Every message traces to a white space finding. No unsupported claims.
- Hooks are directional, not finished copy. Mark as "sample angle."
- No em dashes. No emojis. No fluff. No AI-tell words.
- Do not invent proof assets. Mark gaps as [To Build].
- Do not write ad copy. That is the creative direction brief's job.
- Tables for decisions. Callouts for principles. Short paragraphs.

## Design and Implementation

Read `/mnt/skills/organization/impactable-brand/SKILL.md` for brand kit.
Follow `/mnt/skills/public/docx/SKILL.md` for docx-js rules.
Validate after creation.

## After Creation

1. Validate .docx, present file
2. Summary: core positioning, primary offer, biggest proof gap
3. Next step: strategy doc (if all diagnostics done) or creative direction brief

## Cross-Skill References

**Upstream:** `competitive-white-space` (required), `targeting-worksheet`,
`ecosystem-audit`, company recon

**Downstream:** `client-onboarding-strategy` (The Play, campaign table),
`creative-direction-brief` (execution specs), `campaign-execution-playbook`

**Ongoing:** Pillars become baseline for quarterly Creative Performance diagnostic.
