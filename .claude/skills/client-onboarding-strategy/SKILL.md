---
name: client-onboarding-strategy
description: >
  Create a client-facing onboarding strategy .docx that SYNTHESIZES findings from foundation
  documents and onboarding diagnostics into a clear executive narrative. This skill is a
  summary layer, not an analytical engine. It expects upstream deliverables to exist before
  it runs. If prerequisites are missing, it triggers them first or flags assumptions.
  Trigger on: 'onboarding strategy,' 'initial strategy doc,' 'create the strategy for [client],'
  'build the onboarding doc,' 'client-facing strategy,' 'kick-off doc,' 'engagement strategy,'
  'what are we doing and why,' 'run the full strategy,' or 'build the doc from this.'
  NOT the internal exec snapshot, NOT the operational strategy doc, NOT the pre-sale reviewer,
  NOT any of the individual diagnostics it synthesizes.
---

# Client Onboarding Strategy Document Skill

## What This Produces

A branded Impactable .docx (10-15 pages) that serves as the client-facing strategy narrative.
This document SYNTHESIZES findings from upstream deliverables. It does not perform its own
competitive analysis, audience design, or messaging architecture.

Output: `/mnt/user-data/outputs/[ClientName]_Strategy_Document.docx`

## Architecture: How This Fits

**Pre-Sale Foundation** (carry forward at close):
Company Recon → Competitive White Space → Strategy Brief → Campaign Intel Visual

**Onboarding Diagnostics** (built during onboarding):
Ecosystem Audit → Audience & Persona Design (targeting-worksheet) → Messaging & Offer Architecture

**This Skill:** Synthesizes all upstream into the executive narrative.

**Downstream:** Campaign Execution Playbook → Creative Direction Brief

## Prerequisites and Contracts

Before building, check for upstream deliverables in project files, conversation history,
Google Drive, Gmail, and ClickUp.

### Company Recon (pre-sale-strategic-advisory Output 1)
- **Provides:** Company identity, ICP, buying committee, market position, maturity signals
- **Feeds:** Section 1 (business understanding), Section 2 (Mountain evidence)
- **If missing:** Run lightweight web research. Flag that a full recon was not available.

### Competitive White Space (competitive-white-space skill)
- **Provides:** Competitor profiles, messaging saturation, white space gaps, UVP direction
- **Feeds:** Section 3, The Play (message/positioning), Section 4 (audience rationale)
- **If missing:** HARD DEPENDENCY. Trigger the skill first. Do not write strategy without it.

### Ecosystem Audit (ecosystem-audit skill)
- **Provides:** Website readiness, existing ad accounts, organic presence, CRM maturity, signal infrastructure, warm audience inventory, outbound history
- **Feeds:** Section 2 (Mountain with evidence), Section 5 (pre-launch setup), tracking plan
- **If missing:** Proceed with intake form data. Flag assumptions.
- **Client value:** First shareable deliverable. Client validates before strategy is built.

### Audience & Persona Design (targeting-worksheet skill)
- **Provides:** Persona definitions, audience tiers (warm/ABM/cold), LinkedIn filter specs, third-party signals, Google keywords, exclusions, budget allocation by tier
- **Feeds:** Section 4, The Play (who we target), campaign table
- **If missing:** Do compressed audience design inline. Produces weaker doc.
- **Client value:** Second shareable deliverable. Client validates targeting.

### Messaging & Offer Architecture (messaging-offer-architecture skill)
- **Provides:** Messaging pillars from white space, persona-specific hooks, funnel-stage message map, proof assets inventory, conversion offer design, positioning direction
- **Feeds:** The Play (message, offer), Section 5 (campaign "Why" column)
- **If missing:** Derive messaging from competitive white space directly.
- **Client value:** Third shareable deliverable. Client validates messaging.

### Prerequisite Check Workflow

1. Scan `/mnt/project/` for existing deliverables
2. Search conversation history for prior analysis
3. Search connected tools (Drive, Gmail, ClickUp) for client name + deliverable names
4. Report to user what exists vs. what is missing
5. If critical prerequisites missing (white space, or both audience + messaging): recommend building first
6. If only nice-to-haves missing: proceed with noted assumptions

## Runtime Doctrine Lookups

Instead of embedding all strategic principles, query the knowledge hub at build time.
Use `Impactable Agent:search_impactable_knowledgebase` for these lookups before writing:

1. **"Marketing Maturity Mountain stages graduation triggers"** — for Section 2 and Section 6
2. **"LinkedIn ads funnel structure audience targeting best practices"** — for Section 4 and Section 5
3. **"channel expansion Google budget allocation multi-channel"** — for Section 5 and Section 6
4. **"conversion tracking CRM attribution setup"** — for Section 5 tracking plan
5. **"creative formats audience alignment cold warm retargeting"** — for campaign table

Apply the returned doctrine as governing constraints on every recommendation. Do not contradict
knowledge hub principles. Key defaults that are stable enough to hardcode:

- Audience priority: warm retargeting → ABM → selective cold (one at a time)
- Budget tiers: under $3K = single channel; $5K+ = dual viable; $10K+ = 3 audiences
- Channel sequence: LinkedIn proves model → Google Month 4 → Meta Month 6
- Budget split (multi-channel): 40% Google (capture), 60% other (generation)
- Creative: TLAs last longest, single image fatigues fastest; match format to audience temp
- Never use carousels. Never write ad copy in the strategy doc.

## Workflow

### Step 1: Prerequisite Check
Run the check above. Inventory what exists.

### Step 2: Gather Context
Read all project files. Extract text from .docx and PDF. Search HubSpot, Gmail, ClickUp.

### Step 3: Validate Foundation
If pre-sale docs exist, check against onboarding data. Has anything changed since close?
Note material changes. Do not silently overwrite pre-sale findings.

### Step 4: Run Doctrine Lookups
Query the knowledge hub for the 5 lookups above. Store findings as constraints.

### Step 5: Write "The Play"
The one-page executive summary. Built from upstream deliverables:

**Opening paragraph** (2-3 sentences): Strategic situation from Mountain placement + White Space.

**Five labeled paragraphs** (bold label + plain text):
1. **Who we target:** From Audience Design. Specific titles, company profile, geography.
2. **The message:** From Messaging Architecture or White Space. One sentence positioning.
3. **The funnel:** From doctrine. Stage progression, content types, earning-the-right logic.
4. **The offer:** From Messaging Architecture. Concrete, low-friction conversion ask.
5. **How we track it:** From Ecosystem Audit. DemandSense + CRM. 60-day Impact Report.

### Step 6: Build the .docx
Read `impactable-brand` skill. Copy assets. Install docx. Validate after creation.

## Document Structure (8 Sections)

### Title Page
Client "x Impactable" (56pt navy), "90-Day Demand Generation Strategy" (36pt blue),
service subtitle, divider, prepared for/by/date. Page break after.

### The Play
See Step 5. Callout box style. Fits one page.

### Section 1: We Understand Your Business
**Source:** Company Recon + intake form + transcript

- **What [Company] Solves:** 2-3 paragraphs, buyer's problem framing
- **Who You Sell To:** Two-column table (Attribute | Definition)
- **Primary Buyer Profiles:** 3-4 bold-label paragraphs from Audience Design personas
- **What Makes You Different:** 5-6 bullets from White Space true differentiators
- **Callout:** "Why This Matters for Demand Generation"

### Section 2: Where You Are Today
**Source:** Ecosystem Audit + Company Recon + Mountain framework from knowledge hub

- Framework intro paragraph
- **Mountain Table:** Stage | Status | Where [Company] Stands (5 rows, specific evidence)
- **What You Have Already Proven:** 4-5 bullets from Ecosystem Audit
- **What Is Missing:** 4-5 bullets (gaps engagement fills)
- **Callout:** "Why This Sequence Matters"

### Section 3: Competitive Landscape
**Source:** Competitive White Space (summarize, do not reproduce)

- **Comparison Table:** 3-5 competitors, rows: Positioning, Target, Pricing, Strength, Weakness
- **Saturated Messaging:** 4-6 bullets (what everyone says)
- **White Space:** 3-5 numbered bold-label bullets (what nobody says)
- **Callout:** "Positioning Direction for [Company]"

### Section 4: How We Target Your Buyer
**Source:** Targeting Worksheet + knowledge hub audience doctrine

- Intro on audience efficiency ladder and budget allocation by tier
- **Audience Pocket A:** Filter table (Titles, Seniority, Industries, Size, Geo, Exclusions)
- **Audience Pocket B:** Same format, explain why secondary
- **Third-Party Signals** (if in targeting worksheet): 2-3 key signals
- **Google Search** (if in scope or future rec): Top keywords, timing per channel doctrine
- **Callout:** "How These Channels Work Together"

### Section 5: The 90-Day [Stage Name]
**Source:** Doctrine + Audience Design + Messaging Architecture + Ecosystem Audit

Title with Mountain stage: "The 90-Day Ramp" or "The 90-Day Reach Build"

Opening: "earn the right to the next conversation" logic.

**"What We Launch and Why" Table:** When | What We Run | Stage | Why It Matters

Apply from knowledge hub:
- Creative-to-audience alignment (format matches audience temperature)
- Campaign sequencing (awareness → trust → convert)
- Conditional logic for warm vs. cold start, video vs. image, TLA viability, budget level
- Plain-language stage names (Awareness, Stay Visible, Trust, Test, Convert, Close)

**Budget defaults** (in text, not separate tables):
M1: 70-80% awareness, 20-30% stay-visible
M2: 50% awareness, 30% trust, 20% test
M3: 40% awareness, 30% trust, 30% conversion

**Callout:** "Budget follows audience readiness" principle.

**Pre-Launch (Weeks 0-2):** Pull from Ecosystem Audit (what exists vs. what to install).
Tracking, CRM connection, audiences, creative alignment.

**60-Day Check-In:** Written to decision-maker by name. What the Impact Report covers.
Frame it: "five diagnostic layers, not a dashboard."

### Section 6: How You Know It Is Working
**Source:** Mountain graduation triggers from knowledge hub

- **Graduation Triggers Table:** Trigger | What It Measures | Target (6-8 rows)
- **What the Next Stage Opens Up:** 3-4 bullets (channel expansion, service activation)
- **The Long View:** Timeline table (M1-3, M4-6, M7-12, 12+)
- **Callout:** "The Bottom Line" connecting Mountain to business goals

### Section 7: Engagement Summary
**Source:** SOW, contract, intake form

Two-column table: Service, fees, commitment, ad spend, team, cadence.
Closing on creative responsibility and future channel timing.

## Writing Rules

- Confident, consultative, executive-ready. Second person.
- Plain language in Section 5. No TOF/MOF/BOF. No Campaign Manager jargon.
- No em dashes. No emojis. No marketing fluff. No AI-tell words.
- No banned phrases: "it's worth noting," "let's dive in," "in today's," "moving forward."
- Do not invent data (use "TBD"). Do not invent offers (mark suggestions with "[Suggestion]").
- Tables for structured data. Callout boxes for takeaways. Short paragraphs (2-3 sentences).
- Bold sparingly. No URLs in body. No page breaks between sections (only after title page).
- Address decision-maker by name in 60-Day Check-In.

## Design System

Read `/mnt/skills/organization/impactable-brand/SKILL.md` for full brand kit.

| Element | Style |
|---------|-------|
| H1 | Poppins 18pt bold, navy (#0D2D5E) |
| H2 | Poppins 14pt bold, navy (#0D2D5E) |
| H3 | Poppins 12pt bold, blue (#1B9BD1) |
| Body | Open Sans 11pt, dark gray (#333333) |
| Table headers | Navy background, white text |
| Table alt rows | Light gray (#F5F7FA) |
| Callout boxes | Light blue (#EDF2F8), blue left border (#1B9BD1) |
| Mountain colors | Green (#2D8B55) Complete, Red (#C0392B) You Are Here, Amber (#D4870E) Next, Gray (#999999) Future |

## docx-js Notes

Follow `/mnt/skills/public/docx/SKILL.md`. Key constraints:
- US Letter (12240 x 15840 DXA), LevelFormat.BULLET, dual widths on tables
- WidthType.DXA (never PERCENTAGE), ShadingType.CLEAR (never SOLID)
- Cell margins: { top: 80, bottom: 80, left: 120, right: 120 }
- Validate: `python /mnt/skills/public/docx/scripts/office/validate.py output.docx`

## After Creation

1. Validate .docx
2. Convert to PDF, spot-check for blank pages
3. Present file. 2-3 sentence summary. Do not reproduce doc in chat.

## Cross-Skill References

**Upstream:** `pre-sale-strategic-advisory`, `competitive-white-space`, `ecosystem-audit` (NEW),
`targeting-worksheet`, `messaging-offer-architecture` (NEW)

**Downstream:** `campaign-execution-playbook`, `creative-direction-brief`,
`audience-targeting-report`, `ninety-day-execution-deck`

**Ongoing (quarterly, baseline set at onboarding):** Audience Segment Intelligence,
Creative Performance, Account Intelligence, Channel Efficiency → Impact Report

## Client Experience Sequence

1. Deal closes. Pre-sale docs transfer.
2. Intake form + onboarding call. Review pre-sale docs against new info.
3. Ecosystem Audit shared. Client validates. First value moment.
4. Audience Design shared. Client validates targeting. Second value moment.
5. Messaging Architecture shared. Client validates messaging. Third value moment.
6. Strategy Doc delivered. Synthesizes everything. No surprises.
7. Execution Playbook + Creative Brief built. Account team has everything.
8. Campaigns launch.
