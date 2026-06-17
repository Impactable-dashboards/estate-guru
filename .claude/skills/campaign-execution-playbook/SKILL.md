---
name: campaign-execution-playbook
description: "Create an internal Campaign Execution Playbook that gives the account team everything needed to build campaigns in LinkedIn Campaign Manager and Google Ads. Trigger on: 'execution playbook,' 'campaign build doc,' 'build sheet,' 'campaign specs,' 'execution doc,' 'what does the team need to build,' 'campaign setup doc,' 'launch playbook,' or when someone says 'build the execution doc for [client]' after the strategy doc is done. Also trigger when Olena, Tetiana, CJ, or any account coordinator/campaign specialist needs the build-ready specs for a new client. This is the internal-only doc that translates strategy into Campaign Manager settings. NOT the client-facing strategy doc (use client-onboarding-strategy). NOT the creative brief (use creative-direction-brief). Fire even for casual requests like 'what does Tetiana need to build this' or 'set up the campaigns for [client]' after onboarding."
---

# Campaign Execution Playbook Skill

## What This Produces

An internal, branded Impactable .docx (typically 8-14 pages) that gives the campaign specialist and account coordinator everything needed to build and launch campaigns. This is the "open Campaign Manager and build this" document.

Every campaign spec is copy-paste ready. No strategic explanation needed beyond what informs the build decision.

Output: Polished .docx saved to `/mnt/user-data/outputs/[ClientName]_Campaign_Execution_Playbook.docx`

## When to Use

- After the client-facing strategy doc is complete
- Account team needs build-ready specs for a new client launch
- User says "execution playbook," "campaign build doc," "build sheet," "launch doc"
- User asks what the campaign specialist needs to set up the account

## When NOT to Use

- **Client-facing strategy:** Use `client-onboarding-strategy`
- **Creative direction for client:** Use `creative-direction-brief`
- **Pre-sale proposal:** Use `sales-proposal-reviewer`
- **Post-launch account hierarchy:** Use `account-hierarchy`

## Inputs

This skill requires context from a completed strategy doc or equivalent. It pulls from:

**Conversation context** (from prior strategy work or project files):
- Client name, domain, channels, budget
- Audience segments (Pocket A, Pocket B, etc.) with targeting filters
- Campaign plan (which campaigns, which months, which funnel stages)
- SOW details (management fee, ad spend, service tier)
- Team assignment (division lead, coordinator, specialist)
- Client contacts and communication preferences

**If no prior context exists:** Search project knowledge and past conversations for the client. If insufficient data, ask the user for: client name, channels, monthly ad spend, audience segments, and the 90-day campaign plan.

## Workflow

### Step 1: Gather Context

Pull from conversation history, project files, or search for:
- Client name, domain, industry
- Channels (LinkedIn, Google, Meta, Programmatic)
- Monthly ad spend and split across channels
- Management fee and service tier
- Audience segments with targeting criteria
- Campaign plan (number of campaigns, funnel stages, monthly sequence)
- Team assignment
- Client contacts, timezone, communication preferences

### Step 2: Build the Document

Use the `impactable-docx` skill for branding. Copy assets from the impactable-docx skill directory.

Install: `npm install -g docx`

Save to `/mnt/user-data/outputs/[ClientName]_Campaign_Execution_Playbook.docx`

Validate after creation. Convert to PDF and spot-check for blank pages.

---

## Document Structure

### Title Page

- Client name (large navy Poppins, 56pt)
- "Campaign Execution Playbook" (blue Poppins, 36pt)
- "Internal: For Account Team Only" (gray subtitle)
- Client domain, channels, monthly ad spend, management fee
- Team assignment (Division Lead, Coordinator, Specialist by name)
- Date
- "CONFIDENTIAL: INTERNAL USE ONLY" in red italics
- Page break after title

### Section 1: Campaign Naming Convention

**LinkedIn Campaign Names**
Table: Element | Format
- Structure: [Client]_[Channel]_[Funnel]_[Audience]_[Format]_[Month]
- 3-4 examples using actual campaign names from the plan

**Google Campaign Names** (if Google is in scope)
Table: Element | Format
- Structure: [Client]_[Channel]_[Type]_[AdGroup Theme]
- 2-3 examples

**UTM Structure**
Table: Parameter | Value
- utm_source, utm_medium, utm_campaign, utm_content, utm_term
- Use consistent naming that maps to HubSpot/GA4 tracking

### Section 2: Audience Builds

**Pre-Launch Checklist** (Red warning callout box)
Must be green before any ad spend goes live:
- Platform pixels installed and firing
- DemandSense WebID installed
- GA4 conversion events configured
- CRM integration connected
- Conversion tracking live
- Ad account access confirmed
- Retargeting audiences created

**Audience Pocket A** (Primary Cold)
Table: Filter | Campaign Manager Setting
Required rows: Job Titles, Job Seniority, Job Function, Industries, Company Size, Geography, Exclusions, Expected Size
- Include audience size guidance: "If under X, broaden. If over Y, tighten."

**Audience Pocket B** (Secondary Cold, if applicable)
Same table format. Note launch timing (typically Month 2, not Month 1).

**Additional Pockets** (if budget supports 3+ segments)

**Retargeting Audiences**
Table: Audience | Source | Activation Timing
Include all retargeting audiences that should be created at setup:
- Website visitors (all pages, 90-day)
- Website visitors (high-intent pages, 180-day)
- Video viewers (25%+ and 50%+)
- Company page visitors
- Ad engagement audience
- CRM/HubSpot contact uploads (for exclusion and/or retargeting)

**CRM List Prep** (callout box)
Instructions for cleaning and formatting client's CRM data for upload:
- Export, cleanup, segmentation, CSV formatting, upload as matched audience

### Section 3: Campaign Builds (LinkedIn)

One subsection per campaign, in launch sequence order. Each campaign is a complete build spec.

**Per Campaign Table:**
Table: Field | Setting
Required rows for every campaign:
- Campaign Name (following naming convention)
- Objective (Video Views, Website Visits, Lead Generation, etc.)
- Audience (reference the audience build section)
- Ad Format (Single Video, Single Image, Text Ad, Spotlight, Lead Gen Form)
- Placement (LinkedIn Feed only, disable Audience Network unless intentional)
- Bid Strategy (Maximum Delivery or Manual CPC/CPV with starting bid and switch threshold)
- Daily Budget (calculated from monthly allocation)
- Schedule (continuous, or Mon-Fri if audience supports it)
- Conversion Tracking (which events to track)
- Creative Needed (reference Creative Brief, specify format and quantity)
- CTA Button (LinkedIn preset CTA options)
- UTM (full UTM string)

**Additional fields by format:**
- Lead Gen Form: form fields, thank-you message, CRM integration confirmation
- Spotlight: logo size, headline/description char limits, background image
- Text Ad: headline char limit (25), description char limit (75), logo size (50x50)
- Video: objective clarification (Video Views vs. Website Visits with video)

**Decision rules** (where applicable):
- "If audience is under X, do Y"
- "Switch to manual CPC if CPV exceeds $X after 7 days"
- "Run for 14 days, compare to Pocket A. If within 80% performance, continue."

### Section 4: Campaign Builds (Google Search)

If Google is in scope. One campaign spec with ad group breakdowns.

**Campaign-Level Table:**
Campaign Type, Bid Strategy, Daily Budget, Geography, Networks (Search only, disable Display), Landing Page, Conversion Events

**Per Ad Group:**
- Ad group name
- Keywords (Phrase Match and Exact Match, listed explicitly)
- Negative Keywords (comprehensive list)

**RSA Ad Copy** (if Impactable writes Google copy per SOW):
- 2-3 RSAs with headline variations (up to 15) and description variations (up to 4)
- Organized by theme/ad group

### Section 5: Monthly Budget Allocation

One table per month showing budget distribution.

**Per Month Table:**
Campaign | Channel | Monthly Spend | Funnel Stage
- Total row at bottom
- Budget shifts month-over-month should be visible

Follow Impactable doctrine:
- Month 1: 70-80% TOF, 20-30% MOF, 0% BOF
- Month 2: 60-70% TOF, 30% MOF, 0-10% BOF
- Month 3: 60% TOF, 30% MOF, 10% BOF

### Section 6: DemandSense Configuration

Table: Setting | Configuration
- WebID credits (confirm allocation)
- Audience Tuning (enable after Week 2, which tabs to review)
- Frequency Capping (recommendation based on audience size)
- Ad Scheduling (based on audience timezone/behavior)
- Automated Reporting (who receives, what frequency)
- CRM Connection (HubSpot integration status)

### Section 7: Reporting Cadence and Deliverables

Table: Deliverable | Frequency | Contents
Standard cadence:
- DemandSense email: weekly
- Bi-weekly check-in: email with metrics and optimization notes
- Monthly reporting call: 1 hour, full review
- Mid-month sync: 30 min status check
- 60-Day Impact Report: comprehensive review with Justin

**Client Communication Preferences** (callout box)
- Primary contact, timezone, preferred channels
- Additional stakeholders and their roles
- Communication tools (Zoom, Slack, email)

---

## Writing Rules

- **Internal voice.** Direct, efficient, no fluff. Written for campaign specialists.
- **No em dashes.** Commas, periods, colons.
- **No marketing language.** This is a build doc, not a pitch.
- **Every field must be actionable.** If the specialist cannot copy-paste it into Campaign Manager, rewrite it.
- **Include decision rules.** "If X, then Y" logic wherever performance-dependent decisions exist.
- **Flag dependencies.** If a campaign cannot launch until a prior step is complete, say so explicitly.
- **Red warning boxes** for pre-launch requirements and blockers.
- **Blue callout boxes** for context that informs decisions but is not a build spec.

## Conditional Logic

- **If LinkedIn only (no Google):** Remove Section 4 entirely. Reallocate all budget to LinkedIn campaigns.
- **If Google only:** Remove Section 3. Build Google section as primary.
- **If budget under $3K/month total:** Single channel, 2-3 campaigns max. Simplify budget tables.
- **If budget $5K-10K:** Standard 2-channel setup, 5-7 campaigns across 3 months.
- **If budget $10K+:** Consider 3 audience pockets, more campaigns per month, faster retargeting activation.
- **If client has video assets:** Lead TOF with video format.
- **If no video:** Default to single image for TOF. Note in creative needed field.
- **If TLAs (Thought Leader Ads) are in the plan:** Add TLA campaign specs with personal profile requirements.
- **If Meta is in scope:** Add Meta campaign section following same format as LinkedIn.
- **If Programmatic is in scope:** Add Programmatic section with impression thresholds.

## docx-js Implementation

Use impactable-docx brand config. Follow all rules from `/mnt/skills/public/docx/SKILL.md`:
- US Letter (12240 x 15840 DXA), 1" margins
- LevelFormat.BULLET for lists
- Tables: dual widths, WidthType.DXA, ShadingType.CLEAR, cell margins
- Override heading styles with exact IDs
- Only page break after title page
- Validate after creation

## After Document Creation

1. Validate the .docx
2. Convert to PDF, spot-check for blank pages
3. Present the file
4. Brief summary: "Execution playbook covers X campaigns across Y months with $Z monthly spend. Pre-launch checklist, audience builds, and DemandSense config included."
