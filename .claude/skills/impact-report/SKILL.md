---
name: impact-report
description: >
  Build a client Impact Report that proves Impactable's value using campaign data, audience analytics, and competitive intelligence. Use this skill whenever the user says "impact report," "build the impact report," "impact report for [client]," "prove our value," "show what we've done," "retention deck," "QBR deck," "quarterly review," "impact review," or when there is client campaign data (DemandSense screenshots, Optmyzr PDFs, LinkedIn Campaign Manager exports, Google Ads reports, rate accounts CSVs) and the user wants to turn it into a strategic presentation. Also trigger when a ClickUp comment or task references "impact report" for a specific client. This skill produces a 15-slide strategic presentation. Fire even for casual requests like "let's do the impact report for [client]" or "prep the retention deck." Always ask whether the user wants Gamma slides, a branded .docx, or both.
---

# Impact Report Skill (v3: Evidence-Led Architecture)

## Philosophy

This is NOT a performance report. It is a **strategic narrative** that follows one logic:

1. State the strategy and thesis
2. Present evidence to support it
3. Show where investment should flow next

The structure moves from strategy to proof to action. A new stakeholder should understand the thesis within 2 minutes and be convinced by the evidence within 10.

The report does NOT use the Marketing Maturity Mountain framework in client-facing content. Strategy stage references should use plain language ("validation phase," "scaling phase") if needed, but the framework is internal shorthand, not client vocabulary.

---

## The Diagnostic Foundation

The Impact Report is a summary layer built ON TOP of four quarterly diagnostic reports. If the diagnostics do not exist for this client, build them first or build from raw data with a note that findings should be verified.

**The four diagnostics (build order):**
1. **Audience Segment Intelligence** (skill: `audience-segment-diagnostic`) — who engages, how efficiently, what to change
2. **Account Intelligence and Pipeline Activation** (skill: `abm-account-report`) — named accounts, signal scores, activation plays
3. **Channel Efficiency and Budget Allocation** (skill: `channel-efficiency-diagnostic`) — verified spend, attribution, waste. Skip standalone if single-channel client; fold into the Investment Architecture slides.
4. **Messaging and Creative Performance** (skill: `messaging-creative-diagnostic`) — format hierarchy, messaging angles, competitive messaging context, persona-to-message mapping

Each diagnostic produces an interactive HTML dashboard. The Impact Report pulls headline findings from each and assembles them into the strategic narrative.

---

## Output Format

**Always ask the user:**
"Would you like this as a Gamma presentation, a branded Word document, or both?"

- **Gamma:** Use `Gamma:generate` with Impactable custom theme (`d3cf4tdr16eiyn7`). Format: "presentation", dimensions: "16x9", tone: "professional", audience: "executives", image source: "noImages".
- **Branded .docx:** Use impactable-brand skill for formatting.
- **Both:** Gamma first, then .docx leave-behind.

---

## Slide Structure (15 slides)

The presentation follows this arc: **Strategy → Thesis → Evidence → Investment Logic → Actions**

### ACT 1: STRATEGY AND THESIS (Slides 1-3)

**Slide 1: Cover**
[Client Name] | [Assessment Type] (e.g., "60-Day Strategic Assessment," "Quarterly Impact Review")
[Date Range]
Prepared for: [POC names]
Prepared by: Impactable
No data on this slide. Clean, branded.

**Slide 2: The Strategy at a Glance**
One-page executive snapshot of the engagement. Not a history lesson. A snapshot of the current play.

Include:
- **The Mission:** One sentence on what we set out to prove
- **The System:** How the funnel is structured (TOF/MOF/BOF with brief descriptions of what each does)
- **The Audience:** Who we are targeting and why
- **The Investment:** Monthly spend and total deployed in period
- **Current Status:** One-line assessment of where we are (e.g., "TOF validated, MOF converting, BOF launching")

This slide orients a new stakeholder who has never seen the account. It should stand alone as a briefing document.

**Slide 3: The Thesis**
One provable claim about what the data shows. This is not a generic statement about LinkedIn ads working. It is the one-sentence version of the strategic story.

Follow with 4-5 numbered proof points, each one line with a specific number:
1. [Engagement metric proving targeting works]
2. [Conversion metric proving the funnel works]
3. [Pipeline metric proving business impact]
4. [ICP metric proving audience alignment]

The rest of the deck exists to support these proof points.

---

### ACT 2: AUDIENCE AND SEGMENT EVIDENCE (Slides 4-5)

Source: Audience Segment Intelligence diagnostic

**Slide 4: Who Is Engaging — Firmographic Profile**
Data-forward validation of targeting across the key audience dimensions:

- **Industry:** Top 2-3 industries by click share with CTR and leads. Note any surprise verticals.
- **Company Size:** Which employee bands dominate. Note any bands with zero engagement.
- **Geography:** Primary and secondary markets. Note any efficiency gaps (e.g., Canada outperforms US).

Each dimension gets 2-3 lines of data plus one sentence of interpretation. The point is ICP validation: does the ad data confirm who we assumed the buyer was?

**Slide 5: Who Is Engaging — Buyer Personas**
3-5 persona cards synthesized from title, seniority, function, and lead conversion data.

Each persona includes:
- **Name** (e.g., "The Agency Founder")
- **Verdict** (Invest / Hold / Diagnose)
- **Data:** Titles included, % of clicks, leads, CPL
- **One-line role description** (e.g., "Economic buyer, makes the GEO service line decision")

At minimum include: the highest-volume converting persona, the most efficient converting persona, and any high-click-zero-conversion persona flagged as a gap.

---

### ACT 3: MESSAGING AND CREATIVE EVIDENCE (Slides 6-8)

Source: Messaging and Creative Performance diagnostic + Competitive White Space report

**Slide 6: What Resonates — Messaging Performance**
Rank the messaging angles tested with verdict (Scale / Cut / Refine / Test Next):

For each angle:
- Name the specific ad or headline
- Show the key metric (CTR for TOF, CPL for MOF)
- One sentence on why it works or doesn't

The key insight on this slide: what pattern separates the winning message from the losing ones? (Usually: specificity and revenue framing beat generic category education.)

**Slide 7: Competitive Messaging Context**
Two columns or a grid showing:

**Saturated messaging (do not lead with):** Themes every competitor uses. These are table stakes. Leading with them positions the client against 20+ vendors on undifferentiated claims.

**Open white space (lead with):** Messaging territory no competitor owns. These are the positioning opportunities. Each should trace to the Competitive White Space report.

Include the recommended UVP statement. One sentence. Bold.

This slide is what makes the Impact Report a strategy document, not just a performance review.

**Slide 8: Creative Format Hierarchy**
Table or ranked list of ad formats tested with performance data:

For each format: spend, impressions, CTR (TOF) or CPL (MOF), leads, verdict (Scale/Refine/Hold/Cut).

Flag any critical risks:
- Single-ad dependency (100% of leads from one creative)
- Device performance gaps (desktop vs mobile CPL)
- Creative fatigue signals
- Missing formats worth testing

---

### ACT 4: ACCOUNT ENGAGEMENT AND PIPELINE (Slides 9-11)

Source: Account Intelligence and Pipeline Activation diagnostic

**Slide 9: Account Engagement Funnel**
Visual funnel showing progression:
Reached (ad impressions) → Clicked → Website Visitors → Named Prospects → Pipeline → Signed/Customer

Each stage: count, conversion rate to next stage, brief note.

Below the funnel: named pipeline accounts with stage, industry, size, LinkedIn engagement data (clicks, impressions), and any multi-signal indicators (ad + web + CRM).

**Slide 10: Named Prospects for Activation**
Table or card layout of the highest-value individual prospects identified through DemandSense Web ID or other sources.

For each: name, title, company, industry, engagement depth (visits, pages), LinkedIn profile.

Flag which prospects are already in pipeline and which are net-new activation targets for outreach.

**Slide 11: Pipeline Attribution**
If CRM data exists, show attribution tiers:
- **Tier 1 (Click-Verified):** Accounts with ad clicks AND pipeline activity. Most defensible.
- **Tier 2 (Impression-Verified):** Accounts with confirmed ad impressions AND pipeline.
- **Tier 3 (Multi-Signal):** Accounts appearing across multiple data layers (ads + web + CRM + named prospect).

If CRM data is limited or tracking has gaps, be honest. State the gap, explain the impact, and flag the fix (usually Insight Tag or CAPI implementation).

---

### ACT 5: INVESTMENT ARCHITECTURE (Slides 12-13)

This section is what makes Impactable a strategic partner, not just a channel vendor. It shows how the system works and why investment should shift based on audience readiness.

**Slide 12: Current Investment State**
Show current spend allocation by funnel stage (TOF/MOF/BOF) paired with audience sizes at each stage.

Table or visual:
| Stage | Monthly Spend | Audience Size | Role |
| TOF | $X | [cold pool size] | Feed the retargeting pool |
| MOF | $X | [warm pool size] | Convert engaged visitors |
| BOF | $X | [hot pool size] | Activate pipeline accounts |

State the governing principle: "Budget follows audience readiness. Warm first-party audiences get priority over cold targeting. As the retargeting pool grows, budget shifts from TOF to MOF/BOF."

**Slide 13: Audience Priority Stack**
The logic that governs where every dollar flows. Ordered by signal strength, not audience size.

Five tiers:
1. **Warm First-Party** (highest priority): Website visitors, form openers, video completers, ad engagers. These people have raised their hand.
2. **Retargeting (known accounts):** CRM pipeline, target account list, trial users, event attendees. Named accounts that need sustained frequency.
3. **In-Market Signals:** Companies showing active buying signals: hiring relevant roles, company growth, leadership changes. In the buying window.
4. **Fit + Timing (cold with signals):** ICP-fit accounts with timing indicators: interest traits, engagement traits, growth signals. Better than raw cold.
5. **Cold Native Filters:** Standard LinkedIn firmographic targeting. Broadest pool, lowest priority per dollar. Feeds every tier above it.

**Where expansion lives:** State the expansion trigger clearly. When warm audience frequency exceeds saturation (5x/month) and MOF CPL stops improving, the next channel becomes the obvious move. Name the channel (usually Google Search to capture demand LinkedIn creates, or programmatic retargeting to extend frequency). This makes expansion feel earned by data, not pitched by the agency.

---

### ACT 6: ACTIONS AND CLOSE (Slides 14-15)

**Slide 14: Priority Actions**
5-7 specific actions for the next 90 days. Each traces to a finding from an earlier slide. Each includes:
- What to do (one line)
- Why (the data point that supports it)
- Timeline (immediate / next 2 weeks / next optimization cycle / month 4-5 decision point)
- Expected impact (specific where possible)

Order by urgency, not by slide order. Infrastructure fixes (tracking) come before creative optimization which comes before expansion.

**Slide 15: Close**
[Client Name] × Impactable
[Date Range] | [Assessment Type]
Restate the thesis in one line.
3-4 hero stats from the deck.
"Questions: [Account Manager name] | [Strategist name] | impactable.com"

---

## Writing Rules

**Tone:** Confident, consultative, executive-ready. Written for the CEO/CMO who has 15 minutes.

**Do NOT:**
- Use em dashes (use colons, commas, periods)
- Use emojis in client-facing content
- Use the phrase "Marketing Maturity Mountain" in client-facing content
- Use banned AI vocabulary: delve, tapestry, landscape, multifaceted, utilize, leverage (verb), synergy, holistic, paradigm, robust, streamline, foster, facilitate, encompass, moreover, furthermore, consequently, pivotal, comprehensive, cutting-edge, groundbreaking, transformative, harness, unlock, empower, elevate, amplify, spearhead, navigating, realm, ecosystem
- Invent data. If a number is not verified, write "TBD" or skip it.
- Sugarcoat problems. Honest assessment builds trust.
- Present unverified attribution as confirmed revenue.
- Compare to previous report versions or reference internal process changes.

**DO:**
- Lead with the strategy snapshot, then the thesis, then the evidence
- Frame everything as: here is what we set out to prove, here is what the data shows, here is what to do next
- Use specific numbers from actual campaign data
- Name names: accounts, contacts, companies, specific ad headlines
- Show the waste AND the fix in the same breath
- Include competitive messaging context (saturated vs open) so creative direction is grounded in market reality
- Show the investment architecture with audience priority logic so expansion feels data-driven
- Be honest about what is working and what is not — new stakeholders respect an agency that leads with what is broken
- Surface expansion opportunities only where the data and audience logic support them

---

## Gamma-Specific Instructions

- Theme ID: `d3cf4tdr16eiyn7` (Impactable custom theme)
- Format: "presentation", dimensions: "16x9"
- imageOptions.source: "noImages" (screenshots added manually by user)
- textOptions: tone "professional", audience "executives", amount "medium"
- textMode: "generate"
- Pack ALL slide content into inputText with markdown headers (# for slide titles, ## for section headers within slides)
- Target 15 slides via numCards
- After generation: "Open the Gamma URL to review and add DemandSense screenshots to the relevant slides."

---

## .docx-Specific Instructions

- Use the `impactable-brand` skill for brand formatting
- Use the `docx` skill for document generation
- Structure sections matching the slide titles
- Include all tables and data from the slides
- Save to `/mnt/user-data/outputs/[Client Name]_Impact_Report_[Month Year].docx`

---

## Cross-Skill Dependencies

- `audience-segment-diagnostic` for buyer persona and firmographic data (Diagnostic 1)
- `abm-account-report` for account intelligence and pipeline data (Diagnostic 2)
- `channel-efficiency-diagnostic` for verified spend and attribution (Diagnostic 3, skip if single-channel)
- `messaging-creative-diagnostic` for creative performance and messaging angles (Diagnostic 4)
- `competitive-white-space` for saturated/open messaging themes and UVP direction
- `impactable-brand` for branded .docx formatting and Gamma theme
- `linkedin-ads` for LinkedIn campaign analysis patterns
- `google-ads` for Google Ads analysis patterns (when Google is active)

---

## After Delivery

Remind the user:
1. Add DemandSense screenshots to the relevant Gamma slides manually
2. Review all numbers against source data before presenting to client
3. Schedule an internal review with the account team before the client call
4. The Impact Report call should be scheduled 5-7 days after delivery for prep time
5. Assess which diagnostic HTML dashboards to share as supplemental leave-behinds
6. If the investment architecture slide surfaces an expansion trigger, prep the expansion conversation for the client call
