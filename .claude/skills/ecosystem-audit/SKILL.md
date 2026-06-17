---
name: ecosystem-audit
description: "Create a client-facing Ecosystem Audit that assesses the client's current marketing infrastructure before campaigns launch. Covers website readiness, existing ad accounts, organic presence, CRM maturity, signal infrastructure, warm audience inventory, and outbound history. Produces a branded Impactable .docx with traffic-light status indicators per area and \"what this means for the campaign plan\" callouts. This is the FIRST client-shareable deliverable at onboarding. The client validates \"yes, that is accurate\" before strategy is built on top of it. Trigger on: 'ecosystem audit,' 'current state assessment,' 'what do they have in place,' 'audit their setup,' 'infrastructure check,' 'readiness assessment,' 'what are we working with,' 'onboarding diagnostic,' or when a new client project is created and the user says 'check what they have' or 'assess their current state.' Also triggers as Step 1 of the onboarding diagnostic sequence before targeting worksheet and messaging architecture."
---




# Ecosystem Audit Skill

## What This Produces

A branded Impactable .docx (6-10 pages) that gives the client and the account team a validated
picture of what exists today before any campaigns are built. Every section has a traffic-light
status (Green/Yellow/Red) and a "What This Means" callout connecting the finding to the
campaign plan.

This is a diagnostic, not a strategy. It says "here is what you have" not "here is what we
will do." The strategy doc synthesizes these findings into a plan.

Output: `/mnt/user-data/outputs/[ClientName]_Ecosystem_Audit.docx`

## When to Use

- First step after a deal closes and project files are loaded
- User says "assess their setup," "what do they have," "readiness check," "ecosystem audit"
- Before building the onboarding strategy doc (this is a prerequisite)
- When the account team needs to know what infrastructure exists before building campaigns

## When NOT to Use

- **Internal exec snapshot:** Use `client-exec-snapshot` (covers commercial, risk, sentiment)
- **Ads performance audit:** Use `ads-audit` (analyzes campaign efficiency)
- **Landing page audit:** Use `cro-audit` (conversion rate analysis)
- **Full strategy doc:** Use `client-onboarding-strategy` (narrative layer built on diagnostics)

## Data Sources (What We Typically Have Access To)

### Almost Always Available
- **ImpactRx Questionnaire** (PDF in project files): Company info, ICP, buyer journey, KPIs,
  marketing challenges, competitors, geographic info, existing marketing activity, CRM system,
  approval workflows, brand guidelines
- **SOW/Agreement** (PDF/docx): Services purchased, budget, channels, timeline, access requirements
- **Onboarding call transcript** (docx/txt): Goals, concerns, current marketing, assets,
  team structure
- **Company website** (via web_fetch): Homepage, about, services, pricing, blog, conversion paths
- **LinkedIn company page** (via web_search): Follower count, posting activity
- **HubSpot** (via MCP): Company record, deal details, contacts, notes, lifecycle stages

### Often Available
- **Pre-sale Company Recon** (docx in project files): If pre-sale-strategic-advisory was run
- **Pre-sale Competitive White Space** (docx): Competitor profiles, positioning
- **Gmail threads** (via MCP): Communication history, commitments made, concerns raised
- **ClickUp tasks** (via MCP): Onboarding checklist status, open items
- **Google Drive** (via MCP): Shared docs, prior strategy docs, brand assets

### Sometimes Available (Client Provides or We Request)
- **LinkedIn Campaign Manager exports** (CSV): If client has existing ad account with history
- **Google Ads exports / Optmyzr PDFs**: If client has existing Google account
- **DemandSense data** (screenshots/CSV): If client was using the platform previously
- **CRM export**: Contact lists, lead counts, pipeline data
- **GA4 access or screenshots**: Traffic data, conversion events, source breakdown
- **Sales Navigator exports** (CSV): Profile visitors, saved leads/accounts

### Typically NOT Available at This Stage
- DemandSense/WebID data (installed during onboarding, not before)
- LinkedIn Insight Tag data (may need installation)
- Retargeting audience sizes from Campaign Manager (need account access first)

## Workflow

### Step 1: Read All Project Files

Read everything in `/mnt/project/`. Categorize:
- ImpactRx/intake forms → extract current marketing activity, CRM, goals, challenges
- SOW/agreements → extract services, budget, channels, timeline
- Transcripts → extract concerns, existing assets, team structure, stated infrastructure
- Pre-sale docs → extract recon findings, competitive context
- Any campaign exports → extract performance baselines

### Step 2: Research the Client's Digital Presence

**Website assessment** (web_fetch the homepage + 2-3 key pages):
- What platform? (check source, headers, or search "[company] site:builtwith.com")
- Are there conversion paths? (forms, demo requests, contact pages, gated content)
- Is there a thank-you page for tracking? (check form submission flows)
- Is the site quality consistent with the client's price point?
- Does the blog/resources section have content that could be repurposed as ads?

**LinkedIn company page** (web_search):
- Follower count
- Posting frequency and recency
- Content themes (original vs. reshared)
- Employee advocacy activity

**Founder/CEO LinkedIn presence** (web_search if name known from intake):
- Posting activity (frequency, engagement levels)
- Network size
- Content style (original thought leadership vs. resharing)
- TLA viability signal

**SEO baseline** (web_search "[company name] site traffic" or similar):
- Any available estimates of organic traffic volume
- Top organic keywords if visible
- Blog content library depth

### Step 3: Check Connected Tools

**HubSpot** (if connected):
- Search for the company. Pull record details.
- Check: How many contacts? What lifecycle stages? Any deals? Pipeline data?
- Check: Are there marketing email lists? Event attendees? Lead scoring?
- Assessment: Can we track attribution from ad click to closed deal?

**Gmail** (if connected):
- Search for client name and contact names
- Look for: setup commitments, access grants, concerns raised, technical questions

**ClickUp** (if connected):
- Search for client name
- Look for: onboarding task status, outstanding items, blockers

### Step 4: Query Knowledge Hub for Standards

Use `Impactable Agent:search_impactable_knowledgebase`:
- "onboarding setup checklist Insight Tag DemandSense WebID" — for pre-launch requirements
- "conversion tracking CRM attribution setup" — for tracking assessment standards

### Step 5: Build the Document

Read `/mnt/skills/organization/impactable-brand/SKILL.md` for brand kit.
Read `/mnt/skills/public/docx/SKILL.md` for implementation rules.

## Document Structure (9 Sections)

### Title Page
Client name, "Marketing Ecosystem Audit," "Prepared by Impactable," date.
Page break after.

### Executive Summary (Half Page)
3-4 sentences: What we assessed, what the overall readiness picture looks like, and the
1-2 most important findings that shape the campaign plan.

Traffic-light summary table:

| Area | Status | Key Finding |
|------|--------|-------------|
| Website & Conversion Paths | 🟢/🟡/🔴 | [One sentence] |
| Existing Ad Accounts | 🟢/🟡/🔴 | [One sentence] |
| Organic Presence | 🟢/🟡/🔴 | [One sentence] |
| CRM & Attribution | 🟢/🟡/🔴 | [One sentence] |
| Signal Infrastructure | 🟢/🟡/🔴 | [One sentence] |
| Warm Audience Inventory | 🟢/🟡/🔴 | [One sentence] |
| Outbound & Sales Alignment | 🟢/🟡/🔴 | [One sentence] |

Status definitions:
- **Green:** Ready. No blockers. Can build on this.
- **Yellow:** Partially ready. Gaps exist but are addressable in Weeks 0-2.
- **Red:** Not ready. Requires action before this area can support campaigns.

### Section 1: Website and Conversion Paths

**What we checked:** Platform, page quality, conversion paths, tracking readiness.

**Findings table:**

| Element | Status | Detail |
|---------|--------|--------|
| Platform | — | [WordPress/Webflow/Wix/custom] |
| Tracking capability | 🟢/🟡/🔴 | Can it support Insight Tag, GA4, conversion pixels? |
| Conversion paths | 🟢/🟡/🔴 | Forms, demo requests, gated content, contact page |
| Thank-you pages | 🟢/🟡/🔴 | Exist for conversion tracking? Redirects after form fill? |
| Landing page quality | 🟢/🟡/🔴 | Consistent with price point? Clear CTA? Mobile-ready? |
| Content library | 🟢/🟡/🔴 | Blog posts, case studies, videos, whitepapers available? |

**Callout: "What This Means for the Campaign Plan"**
- If conversion paths are strong: we can drive traffic directly to the site from Day 1
- If weak: we may need Lead Gen Forms on LinkedIn or a dedicated landing page
- If no thank-you page: conversion tracking requires an alternative method (CAPI, intent clicks)

### Section 2: Existing Ad Accounts

**What we checked:** LinkedIn Campaign Manager, Google Ads, Meta, programmatic history.

If the client has existing ad accounts with data, assess:

| Channel | Status | Spend History | Performance Signal | Data Usable? |
|---------|--------|--------------|-------------------|-------------|
| LinkedIn | 🟢/🟡/🔴/N/A | [Period, total] | [Key metric] | [Yes/Partial/No] |
| Google | 🟢/🟡/🔴/N/A | [Period, total] | [Key metric] | [Yes/Partial/No] |
| Meta | 🟢/🟡/🔴/N/A | [Period, total] | [Key metric] | [Yes/Partial/No] |
| Other | 🟢/🟡/🔴/N/A | — | — | — |

For each active channel, 2-3 sentences on: what was running, what the data tells us, whether
we can learn from it or need to start fresh.

If no existing accounts: Note this. Status = Yellow (not a problem, just means no baseline data).

**Callout: "What This Means"**
- If history exists: we can learn from past performance, skip some testing, and build on warm pools
- If starting fresh: Month 1 is entirely data-buying. Set expectations accordingly.

### Section 3: Organic Presence

**What we checked:** LinkedIn company page, founder/CEO LinkedIn activity, SEO baseline,
content library.

| Element | Status | Detail |
|---------|--------|--------|
| Company LinkedIn page | 🟢/🟡/🔴 | [Follower count], [posting frequency], [content quality] |
| Founder/CEO LinkedIn | 🟢/🟡/🔴 | [Activity level], [engagement], [TLA viability] |
| SEO / Organic traffic | 🟢/🟡/🔴 | [Estimated volume], [content depth] |
| Content library | 🟢/🟡/🔴 | [What exists: case studies, videos, blog posts, whitepapers] |
| Employee advocacy | 🟢/🟡/🔴 | [Any employee posting activity visible?] |

**TLA Viability Assessment** (Thought Leader Ads):
If founder/CEO is active on LinkedIn with original content and reasonable engagement,
note TLA as a viable format. If not, note that company-page Sponsored Content is the
default and TLAs can be activated once content is established.

**Callout: "What This Means"**
- Strong organic = we can amplify existing content as ads (fastest path to awareness)
- Weak organic = we build from scratch with company-page ads, which is fine but slower
- Active founder = TLA opportunity (these outperform company ads per Impactable benchmarks)

### Section 4: CRM and Attribution Readiness

**What we checked:** CRM system, data maturity, attribution capability.

| Element | Status | Detail |
|---------|--------|--------|
| CRM system | — | [HubSpot/Salesforce/Pipedrive/spreadsheet/none] |
| Contact volume | 🟢/🟡/🔴 | [Approximate count, lifecycle stage distribution if known] |
| Lead scoring | 🟢/🟡/🔴 | [In place / not in place] |
| Pipeline tracking | 🟢/🟡/🔴 | [Stages defined? Revenue tracked? Close dates?] |
| Attribution capability | 🟢/🟡/🔴 | [Can we connect CRM → LinkedIn for conversion tracking?] |
| Uploadable lists | 🟢/🟡/🔴 | [CRM contacts, event attendees, customer lists for Matched Audiences?] |

Attribution method recommendation based on CRM:
- HubSpot/Salesforce: CRM-based conversion via Zapier or CAPI (gold standard)
- Other CRM with API: Possible with custom setup, may need CAPI
- Spreadsheet/none: Fall back to thank-you page tracking or intent-click method

**Callout: "What This Means"**
- Strong CRM = we can prove ROI from Day 1 and build the attribution story the Impact Report needs
- Weak CRM = attribution is a risk. Impact Reports will rely on directional signals, not closed-loop data. Recommend CRM improvement as parallel workstream.

### Section 5: Signal Infrastructure

**What we checked:** Tracking pixels and data collection tools.

| Signal | Status | Detail |
|--------|--------|--------|
| LinkedIn Insight Tag | 🟢 Installed / 🔴 Not installed | [Check via website source or client confirmation] |
| DemandSense | 🟡 Pending setup | [Standard — installed during onboarding] |
| WebID | 🟡 Pending setup | [90-day trial activated during onboarding] |
| GA4 | 🟢/🟡/🔴 | [Installed? Conversion events configured?] |
| Meta Pixel / CAPI | 🟢/🟡/🔴/N/A | [If Meta is in scope] |
| Google Ads tags | 🟢/🟡/🔴/N/A | [If Google is in scope] |
| UTM parameters | 🟢/🟡/🔴 | [Consistent UTM structure in place?] |

Note: DemandSense and WebID are always "pending" at this stage (installed during onboarding,
not before). The Insight Tag may or may not be installed depending on whether the client
ran LinkedIn ads previously.

**Pre-Launch Tracking Checklist** (from knowledge hub standards):
- [ ] LinkedIn Insight Tag installed and firing on all pages
- [ ] DemandSense pixel installed
- [ ] WebID pixel installed (90-day trial activated)
- [ ] GA4 conversion events configured (form fills, key page views)
- [ ] CRM integration connected to LinkedIn Campaign Manager
- [ ] UTM parameters defined for cross-platform reporting
- [ ] Retargeting audiences created in Campaign Manager

**Callout: "What This Means"**
- Every item checked = campaigns can launch on schedule
- Missing items = potential delay. List specific items that need client action with owners.

### Section 6: Warm Audience Inventory

**What we checked:** Existing audiences that can be targeted from Day 1.

| Audience Pool | Status | Estimated Size | Source |
|--------------|--------|---------------|--------|
| CRM contacts (uploadable) | 🟢/🟡/🔴 | [count or "unknown"] | [CRM name] |
| Email/newsletter list | 🟢/🟡/🔴 | [count or "unknown"] | [ESP name] |
| Event attendees | 🟢/🟡/🔴 | [count or "unknown"] | [source] |
| Website visitors (retargetable) | 🟢/🟡/🔴 | [count or "unknown"] | [Insight Tag history] |
| LinkedIn ad engagers | 🟢/🟡/🔴 | [count or "unknown"] | [Prior campaign history] |
| Video viewers | 🟢/🟡/🔴 | [count or "unknown"] | [Prior video ads] |
| Company page followers | 🟢/🟡/🔴 | [count] | [LinkedIn page] |
| Customer list | 🟢/🟡/🔴 | [count or "unknown"] | [For exclusion + lookalike] |

**Warm vs. Cold Start Assessment:**
Based on the inventory above, state clearly:
- "Warm start" = sizable retargeting pools exist. Lead with retargeting, add cold in parallel.
  Budget allocation: 60% warm, 25% ABM, 15% cold test.
- "Cold start" = minimal warm audiences. Lead with cold, build retargeting pools as audiences engage.
  Budget allocation: 40% warm (builds fast), 35% ABM, 25% cold.

**Callout: "What This Means"**
- Warm start = fastest path to conversions. Can demonstrate pipeline influence sooner.
- Cold start = Month 1 is entirely data-buying. Conversion-stage campaigns activate Month 2-3.
  Set expectations with the client that the first 30-60 days are foundation-building.

### Section 7: Outbound and Sales Alignment

**What we checked:** Outbound activity, sales team capacity, handoff process.

| Element | Status | Detail |
|---------|--------|--------|
| Cold outbound active? | 🟢/🟡/🔴 | [LinkedIn DMs, cold email, sequences] |
| Outbound tool | — | [HeyReach/Lemlist/Apollo/manual/none] |
| Response rates (if known) | — | [Percentage or "unknown"] |
| Sales team capacity | 🟢/🟡/🔴 | [Can they follow up on leads within 24-48 hours?] |
| Lead handoff process | 🟢/🟡/🔴 | [Defined? Automated? Manual?] |
| Sales + marketing alignment | 🟢/🟡/🔴 | [Do they share data? Feedback loop in place?] |

**Callout: "What This Means"**
- If outbound exists: ads and outbound can be coordinated. Accounts warmed by ads
  get higher outbound response rates.
- If no outbound: ads carry the full demand generation load. Consider activating Impactable
  outreach service once signal data identifies high-intent accounts.
- If sales capacity is limited: conversion volume must be calibrated. No point generating
  20 demos/month if the team can only handle 5.

### Section 8: Summary and Pre-Launch Action Items

**Readiness Score:** [X of 7 areas Green, Y Yellow, Z Red]

**Action items table:**

| # | Action | Owner | Deadline | Status |
|---|--------|-------|----------|--------|
| 1 | [Install Insight Tag] | [Client IT] | [Date] | Pending |
| 2 | [Grant Campaign Manager access] | [Client] | [Date] | Pending |
| 3 | [Export CRM contact list for Matched Audiences] | [Client] | [Date] | Pending |
| ... | ... | ... | ... | ... |

**Callout: "What We Build On"**
2-3 sentences summarizing the strongest assets and the biggest gap. Frame positively:
"[Company] brings [strongest asset]. The primary setup item before launch is [gap].
Once [gap] is resolved, campaigns can launch on the timeline outlined in the strategy."

## Writing Rules

- Client-facing, professional, consultative. Written for a CMO/VP, not a technical team.
- Traffic-light status indicators make it scannable. Red items get immediate attention.
- Every section ends with a "What This Means" callout connecting to the campaign plan.
- No em dashes. No emojis (except traffic light indicators 🟢🟡🔴 in tables). No fluff.
- Do not invent data. If unknown, write "Unknown — to be confirmed during onboarding."
- Short paragraphs. Tables for structured findings. Callout boxes for implications.
- No URLs or file paths in the document body.

## Design System

Read `/mnt/skills/organization/impactable-brand/SKILL.md`. Key elements:

| Element | Style |
|---------|-------|
| H1 | Poppins 18pt bold, navy (#0D2D5E) |
| H2 | Poppins 14pt bold, navy (#0D2D5E) |
| Body | Open Sans 11pt, dark gray (#333333) |
| Table headers | Navy background, white text |
| Table alt rows | Light gray (#F5F7FA) |
| Status Green | #2D8B55 background in status cells |
| Status Yellow | #D4870E background in status cells |
| Status Red | #C0392B background in status cells |
| Callout boxes | Light blue (#EDF2F8), blue left border (#1B9BD1), navy title |

## docx-js Notes

Follow `/mnt/skills/public/docx/SKILL.md`. US Letter, LevelFormat.BULLET, dual widths,
WidthType.DXA, ShadingType.CLEAR. Validate after creation.

## After Creation

1. Validate .docx
2. Convert to PDF, spot-check for blank pages
3. Present file
4. Summary in chat: overall readiness (how many green/yellow/red), the single most
   important finding, and whether to proceed to the next diagnostic or resolve blockers first
5. Recommend next step: targeting worksheet (if ready) or resolve red items first

## Cross-Skill References

**This skill feeds:** `client-onboarding-strategy` (Section 2: Mountain placement, Section 5: pre-launch setup)

**Related but different:**
- `client-exec-snapshot` — internal, covers commercial risk and sentiment
- `ads-audit` — analyzes existing campaign performance
- `cro-audit` — audits conversion rate on specific pages

**Next in sequence:** `targeting-worksheet` → `messaging-offer-architecture` → `client-onboarding-strategy`