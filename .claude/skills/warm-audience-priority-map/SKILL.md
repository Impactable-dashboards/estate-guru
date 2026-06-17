---
name: warm-audience-priority-map
description: "Assess and prioritize a client's existing warm audiences before the strategy doc is built. Maps every uploadable list, retargeting pool, and engager audience by size estimate, match rate risk, upload path, and activation priority. Produces a branded .docx and optional HTML visual showing which warm pools go first and why. This determines whether warm-first pacing is viable and what Month 1 looks like. Trigger on: 'warm audiences,' 'warm audience map,' 'warm audience priority,' 'what warm pools do they have,' 'CRM lists,' 'audience inventory,' 'what can we upload,' 'retargeting pools,' or when building the strategy and need to assess what warm data exists. Runs AFTER messaging architecture and BEFORE the strategy doc. Also runs AFTER ecosystem audit since it depends on knowing what infrastructure exists."
---

# Warm Audience Priority Map Skill

## What This Produces

A branded Impactable .docx (4-8 pages) and optional dark-themed HTML visual that maps every warm audience the client has or can build, scored by priority for campaign activation. This document answers: "What warm pools do we have, how big are they, which go first, and what's missing?"

This is a diagnostic that feeds directly into the strategy doc's warm-first sequencing. If the warm pools are too small or the CRM list is unusable, it changes the entire Month 1 plan.

Output: `[ClientName]_Warm_Audience_Priority_Map.docx` (and optionally `.html`)

## When to Use

- After the ecosystem audit (Step 2) and messaging architecture (Step 5) are complete
- Before building the strategy doc (Step 7) — the strategy needs to know what warm pools exist
- When the strategist needs to determine if warm-first pacing is viable at the client's scale
- When the user asks "what warm audiences do they have" or "what can we upload Day 1"

## When NOT to Use

- **Ecosystem audit:** Covers infrastructure (pixels, accounts, CRM maturity). Use ecosystem-audit skill.
- **Targeting worksheet:** Covers cold targeting and keyword strategy. Use targeting-worksheet skill.
- **Strategy doc:** Synthesizes this map into the campaign plan. Use client-onboarding-strategy skill.

## Inputs Required

Pull from project files, executive snapshot, and ecosystem audit:
- CRM system name and export capability (HubSpot, Salesforce, etc.)
- Customer/account list — how many contacts? How many companies?
- Email subscriber list — separate from CRM? How many?
- Pipeline/MQL list — active opportunities, recent MQLs
- Newsletter subscribers (if separate from email list)
- Event attendee lists (webinars, conferences, trade shows)
- Website traffic estimates (monthly visitors, key pages)
- LinkedIn company page followers (check the page directly)
- Existing ad account history (any prior retargeting audiences?)
- Sales Navigator connections/network (if applicable)

If inputs are missing, flag them as "unknown — confirm at kickoff" and note the risk.

## Document Structure

### Section 1: Warm Audience Inventory

Table mapping every known warm pool:

| Pool | Source | Est. Size | Match Rate Risk | Upload Path | Activation |
|------|--------|-----------|-----------------|-------------|------------|
| CRM customers | HubSpot export | Unknown | Medium — depends on email quality | LinkedIn Matched Audience + Meta Custom Audience | Day 1 (Phase 0) |
| Email subscribers | Mailchimp/Klaviyo export | Unknown | Medium | LinkedIn Matched Audience + Meta Custom Audience | Day 1 (Phase 0) |
| Pipeline / MQLs | CRM export | Unknown | Low — recent contacts | LinkedIn Matched Audience | Day 1 (Phase 0) |
| Newsletter subscribers | Email platform | Unknown | Medium | LinkedIn Matched Audience | Day 1 (Phase 0) |
| Website visitors (30-day) | LinkedIn Insight Tag | 0 (new pixel) | N/A — builds over time | Auto-built after pixel install | Week 2+ |
| Website visitors (90-day) | LinkedIn Insight Tag | 0 (new pixel) | N/A | Auto-built | Month 2+ |
| Page-specific visitors | LinkedIn Insight Tag | 0 | N/A | Auto-built per URL rule | Week 2+ |
| LinkedIn ad engagers | Campaign Manager | 0 (no prior ads) | N/A | Auto-built after campaigns launch | Week 2+ |
| Company page followers | LinkedIn page | Check actual count | N/A — targetable natively | LinkedIn campaign targeting | Day 1 |
| Meta retargeting (site) | Meta Pixel | 0 (new pixel) | N/A | Auto-built after pixel install | Week 2+ |
| Meta CRM audience | Meta upload | Same as CRM list | Medium | Meta Custom Audience upload | Day 1 (Phase 0) |

### Section 2: Warm Pool Priority Tiers

Rank warm pools into activation tiers:

**Tier 1 — Upload Day 1 (Phase 0)**
These are the pools that exist before any campaigns run. They power Month 1 warm retargeting.
- CRM customer list
- Pipeline / MQL contacts
- Email subscribers
- Newsletter subscribers
- Event attendee lists

**Tier 2 — Build During Month 1**
These pools don't exist yet but start building as soon as tracking is installed and campaigns launch.
- 30-day website visitors (Insight Tag + Meta Pixel)
- Page-specific visitors (key conversion pages)
- LinkedIn ad engagers
- Meta page engagers

**Tier 3 — Mature by Month 2-3**
These pools need time and volume to become useful for targeting.
- 90-day and 180-day website visitors
- Cross-channel audiences (Google converters loaded to LinkedIn)
- Lookalike/similar audiences built from Tier 1 seeds
- Company page followers (if growth campaigns are running)

### Section 3: Viability Assessment

Answer these questions for the strategy doc:

1. **Is warm-first pacing viable?** If Tier 1 pools total fewer than 500 contacts, warm-first may produce zero impressions. The strategy needs to account for this (e.g., launch cold and warm simultaneously, or start with Google search while warm pools build).

2. **What's the expected LinkedIn match rate?** Industry average is 30-60%. If the CRM list is old, uses personal emails instead of work emails, or has bad data, match rate could be under 20%. Flag this risk and recommend Clay enrichment if needed.

3. **What's the expected Meta match rate?** Meta matches on email + phone + name. Usually 40-70% for B2B lists. Lower than LinkedIn for professional contacts.

4. **Which warm pools are missing?** What the client should have but doesn't (e.g., no email list, no event attendees, no newsletter). Note as future growth opportunities.

5. **What's the cross-channel warm strategy?** Can Google search converters be loaded to LinkedIn as a Matched Audience? Can LinkedIn engagers be retargeted on Meta? Map the cross-channel flow.

### Section 4: Upload Prep Instructions

Provide the client (usually the marketing coordinator) with:
- Export format: CSV, UTF-8, columns needed (email, first name, last name, company, job title)
- Where to export from (CRM, email platform, event tool)
- How many separate lists to prepare (customers vs. pipeline vs. email)
- Deadline for delivery (typically Phase 0, 7-10 days before launch)
- Who to send them to (account team email)

### Section 5: What This Means for the Campaign Plan

Connect the warm audience findings to the strategy:
- "CRM list of X contacts means Month 1 warm retargeting on LinkedIn is viable at $Y/mo"
- "No email list means Meta warm retargeting will be CRM-only until site visitors accumulate"
- "138 LinkedIn followers means Follower campaign is a growth play, not a retargeting play"
- "Zero website visitors means all retargeting audiences build from scratch starting Day 1"

## Doctrine References

Search the Impactable MCP knowledge hub before building:
- `Impactable Agent:search_impactable_knowledgebase` with "warm audience retargeting CRM upload matched audience"
- `Impactable Agent:search_impactable_knowledgebase` with "audience size minimum LinkedIn matched audience"
- Confirm minimum audience sizes for each platform (LinkedIn: 300 matched, Meta: 100 custom audience)

## Formatting

Use Impactable brand guidelines (impactable-brand skill):
- Navy headers, teal accents
- Traffic-light status indicators where applicable (Green = ready, Yellow = needs work, Red = missing/blocked)
- "What This Means" callout boxes connecting findings to the campaign plan

## After Creation

1. Flag any Tier 1 pools that are unknown size — these are kickoff questions
2. Flag any match rate risks — these determine whether warm-first is viable
3. Note dependencies: "CRM list must be delivered by [date] or Month 1 warm retargeting cannot launch"
4. Hand off to the strategy doc as a direct input
