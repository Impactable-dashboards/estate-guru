---
name: ninety-day-campaign-build
description: >
  Create a 90-Day Campaign Build visual for any Impactable client. Produces a standalone
  dark-themed HTML showing every campaign by month AND by funnel stage, with channel logos,
  keyword research, budget architecture, ecosystem grid, and DemandSense tiers. Visual
  companion to the strategy doc. Trigger on: '90-day campaign build,' 'campaign build visual,'
  'build the campaign plan,' 'show the campaigns,' 'campaign build for [client],' 'what are
  we launching,' 'build the visual,' 'campaign build HTML,' or when the strategy doc is done
  and user says 'build the visual' or 'show me what we're launching.' Fire even for 'put the
  campaigns on a page' or 'make the campaign build.' NOT the strategy doc
  (client-onboarding-strategy), NOT the execution playbook (campaign-execution-playbook),
  NOT the creative brief (creative-direction-brief), NOT slides (ninety-day-execution-deck).
---

# 90-Day Campaign Build Skill

## What This Produces

A standalone, dark-themed, Impactable-branded HTML document (~700-900 lines) that visualizes the entire 90-day campaign architecture. Two views of the same campaigns: (1) What Launches Each Month, (2) Campaigns by Funnel Stage. Plus ecosystem grid, visibility tiers, Impact Report diagnostics, graduation triggers, and disciplined exclusions.

This is the "one page that tells the whole story" — a visual the strategist walks through with the client and the account team uses as a reference.

Output: `/mnt/user-data/outputs/[ClientName]_90Day_Campaign_Build.html`

## When to Use

- After the client-facing strategy doc is complete
- User asks for the campaign build visual or campaign plan
- User wants to see all campaigns mapped across months and funnel stages
- Before the execution playbook (this informs the build specs)

## When NOT to Use

- **Strategy doc:** Use `client-onboarding-strategy`
- **Execution playbook:** Use `campaign-execution-playbook`
- **Creative brief:** Use `creative-direction-brief`
- **Slides/deck:** Use `ninety-day-execution-deck`

## Inputs Required

Before building, confirm you have:
- Client name, domain, industry vertical
- Total budget (media + management + setup) and channel split
- Channel mix (LinkedIn, Google, Meta, Programmatic — which are in scope)
- Audience segments with targeting criteria
- Campaign plan (which campaigns, which months, which funnel stages)
- UVP / core positioning statement
- Key messaging by funnel stage
- Competitive landscape summary (white space gaps)
- Landing pages available
- Client contacts and key dates (hard deadlines, Impact Report timing)

If inputs are missing, search project knowledge and conversation history. If still insufficient, ask.

## Doctrine References

Before building, validate pacing and structure against Impactable doctrine:

1. **Search the Impactable MCP knowledge hub** for the client's channel mix:
   - `Impactable Agent:search_impactable_knowledgebase` with query about campaign pacing, warm-first sequencing, and the specific channels in scope
   - Pull the standard pacing pattern for the budget tier

2. **Core pacing rules (non-negotiable):**
   - **Warm first, cold second.** CRM/retargeting activates Day 1. No cold spend until warm pools are confirmed live and pixels are firing.
   - **1 in-feed campaign per month on LinkedIn**, balanced with dynamic ad formats (Text, Spotlight, Follower, Lead Gen Form).
   - **Google launches 2-3 core campaigns Month 1** (typically: educational/high-intent, competitor, features/category). Months 2-3 are keyword refinement, not new campaign launches — UNLESS a campaign was deliberately deferred (e.g., competitor campaign deferred to M2 for LP readiness).
   - **Meta stays warm-only at low budgets** ($1-2K/mo). Cold Meta launches only when budget supports it AND LinkedIn cold creative can be reformatted (same persona, same creative, two channels).
   - **5% budget reserve** held for mid-flight reallocation. Deploys at Day-30 and Day-60 checkpoints based on data.
   - **Lead Gen Form launches Month 3 only.** The warm pool doesn't exist in M1-M2. LGF harvests the audience Months 1-2 build.
   - **Brand defense campaign is trigger-based**, not Day 1. Monitor branded search queries starting M2; add when volume appears (typically M3-M4 for new accounts).

3. **Budget tier pacing patterns** (from Impactable doctrine):
   - **Tier 1 ($2K-4K LinkedIn cold):** 1 cold segment, 2 total LinkedIn campaigns, 1 primary LP in Phase 1
   - **Tier 2 ($4K-8K LinkedIn cold):** 2 cold segments, 4-5 total LinkedIn campaigns, 2 LPs
   - **Tier 3 ($8K+ LinkedIn cold):** 3+ cold segments, 6+ campaigns, full-funnel format mix

4. **Google campaign structure** (from Impactable Google Ads doctrine):
   - 3 campaign buckets: Brand, High-Intent Non-Brand, Competitor
   - Brand defense: only if not ranking #1 organically OR competitors bidding
   - Phrase Match + Exact Match only. No Broad Match.
   - Search only. Disable Display Network and Search Partners.

## Document Structure

### Visual Architecture (in this exact order)

**1. Hero Section**
- Gradient title "The Strategy in Motion" (or similar)
- Client name, campaign name, engagement type
- Total investment framing (e.g., "$36,900 / 90 days")
- One-sentence purpose statement

**2. Upstream Summary (4-column grid)**
- White Space (# gaps mapped)
- Audience Priority (# warm pools + future unlocks)
- Personas (# buyer types, which is cold focus M1)
- Messaging (# pillars, funnel-staged)

**3. UVP Callout**
- Teal accent border, prominent positioning
- Core value proposition verbatim

**4. Budget Bar**
- Color-coded proportional bar (LinkedIn blue, Google gold, Meta purple)
- Channel allocations + 5% reserve (teal)
- 90-day total breakdown

**5. Pacing Logic Note**
- Brief explanation of the build pacing discipline
- Reference the 1-in-feed-per-month rule, Google launch sequence, Meta warm/cold timing

**6. Format Legend**
- Pill badges for each ad format in use (In-feed, Spotlight, Text, Follower, LGF, Search, Meta Retarget, Meta Cold, Setup)

### View 01: What Launches Each Month

**Phase 0 (Pre-Launch Setup)**
- 2-up card grid: tracking/accounts + ABM list assembly
- Status row with hard deadline gate

**Month 1 through Month 3**
Each month is a `.phase` container with:

- **Phase header:** Month badge + title + dates + theme tagline + campaign count
- **Channel-grouped sections** (critical UX pattern):
  - Each active channel gets its own section with a **colored banner header**:
    - LinkedIn: blue (#0A66C2) background gradient + left border + LinkedIn logo SVG
    - Google: gold (#D4A843) background gradient + left border + Google "G" logo SVG  
    - Meta: purple (#7C3AED) background gradient + left border + Meta infinity logo SVG
  - Banner shows: logo + channel name + "X campaigns · $Y" on the right
  - Cards sit below the banner in the appropriate grid layout
  - LinkedIn: 2-up grid (standard)
  - Google: 2-up grid for 2 campaigns, or use standard 2-up even for 3 (avoid 3-up if keywords are present — too cramped)
  - Meta: 1-up full-width for single campaign

- **Campaign cards** contain:
  - Card top row (with bottom border separator): campaign number pill (white on dark chip), format badge, budget pill (teal-tinted)
  - Campaign name (bold)
  - Campaign meta: Audience, Hook/Message angle, rationale ("Why warm in-feed first")
  - For Google cards: keyword list (uniform formatting, asterisk * for UVP-edge terms, footnote below)

- **Feeder strip** (orange accent): what this month's campaigns produce for next month
- **Status row:** mid-month and end-of-month review actions + gate date

**Months that only have LinkedIn campaigns** still get the LinkedIn banner header (blue gradient + logo). Every campaign in every month must sit under a branded channel banner. No orphan cards without channel identity.

**Ongoing campaign strips:** For Month 2+, include a "M2 ongoing" feeder strip that names continuing campaigns from prior months by channel.

### View 02: Campaigns by Funnel Stage

Intro note explaining that Google search appears in both TOF and BOF (first-visit driver + high-intent capture).

**3 funnel stages, each a `.funnel` container:**

**TOF / Awareness / First-Touch Discovery** (orange theme)
- Job description: what this stage does in the system
- 3-column channel layout: LinkedIn | Google | Meta
- Each column has a header with channel logo + campaign count
- Campaigns shown as compact cards (campaign number, format badge, launch month badge, budget, name, 1-2 line strategy summary)

**MOF / Engagement / Build Trust** (teal theme)
- Same 3-column layout
- Where Google shows "cross-channel" (search converters feed LinkedIn retargeting)

**BOF / Conversion / Make the Ask** (green theme)
- Same 3-column layout
- Google campaigns appear here again (high-intent capture) alongside LGF

**Channel column rules:**
- If a channel has 0 campaigns in a stage, show a dashed-border empty state with explanation (e.g., "Held back at this budget")
- If a channel's role is cross-channel (e.g., Google converters feed LinkedIn retargeting), show as an empty state with explanation
- Channel column headers include the channel logo SVG

### Ecosystem Grid (4x3 cross-table)

Rows: Awareness, Engagement, Conversion, Pipeline
Columns: LinkedIn, Google, Meta
Signal progression bars between rows showing the engagement signals that trigger stage transitions.
"Future" cells are dimmed for Pipeline row.

### Visibility & Insights (3 tiers)

- Tier 01: DemandSense live access (always-on dashboards)
- Tier 02: Monthly insights (channel-by-channel analysis)
- Tier 03: Impact Report (the headliner)
  - 4 diagnostic cards in 2-up grid:
    1. Re-run competitive white space
    2. Analyze data by persona
    3. Identify visitors and prospects
    4. Messaging angles that worked vs. didn't
  - Outcome statement: "Data behind the assumptions → next 90-day path forward"

### Graduation Card
- Month 4+ deal acceleration as standalone campaign
- Trigger conditions for graduation

### "Not Building Yet" Section
- 2-column grid of disciplined exclusions
- Each with the reason it's excluded and the trigger for activation
- Standard exclusions to consider: second cold persona, cold Meta (if not launched), video/viewer audiences, programmatic, named ABM in-feed (if layered within cold), RB2B/Leadfeeder, Thought Leader Ads, outbound sequencing, Google brand defense (if deferred)

### Footer
- Impactable branded
- Campaign count, view count, keywords note

## Design Tokens

Use these CSS variables (Impactable brand):

```
--bg:#0a0e1a; --surface:#0f1525; --card:#141b2e; --card-2:#1a2236;
--border:#2a3654; --border-2:#3b496b;
--navy:#1A3B6D; --blue:#0099D1; --teal:#00C4B3;
--orange:#F4A261; --yellow:#FFD166; --gold:#D4A843;
--white:#F8FAFC; --muted:#94A3B8; --green:#2ECC71;
--purple:#9B59B6; --li:#0A66C2; --m-purple:#7C3AED;
```

Fonts: Space Grotesk (headings), DM Sans (body), JetBrains Mono (data/labels). Load from Google Fonts.

Channel banner colors:
- LinkedIn: #0A66C2 (blue)
- Google: #D4A843 (gold)
- Meta: #7C3AED (purple)

## SVG Channel Logos

Embed these inline SVGs for channel identification (no external image references — file must be standalone):

**LinkedIn** (blue rounded square with white "in"):
```svg
<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#0A66C2"/><path d="M7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" fill="#fff"/></svg>
```

**Google** (white circle with gold G):
```svg
<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path fill="#D4A843" d="M21.35 11.1H12v3.92h5.45c-.51 2.5-2.62 3.92-5.45 3.92-3.31 0-6-2.69-6-6s2.69-6 6-6c1.42 0 2.71.51 3.72 1.34l2.93-2.93C16.91 4 14.59 3 12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c4.5 0 8.59-3.27 8.59-9 0-.54-.06-1.16-.24-1.9z"/></svg>
```

**Meta** (purple rounded square with white infinity):
```svg
<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#7C3AED"/><path d="M6.5 9.1c1 0 1.9.9 3.4 3.5l1.5 2.6c1.7 2.9 2.9 5 4.4 5 1.4 0 2.4-1.5 2.9-3.6-.6.5-1.2.7-1.9.7-1.5 0-2.5-1.5-4-4l-1.5-2.6C9.7 7.9 8.3 6 6.6 6c-1.5 0-2.7 1.4-3.5 3.7.9-.4 1.7-.6 3.4-.6z" fill="#fff"/></svg>
```

Use 22x22 in channel section banners, 18x18 in funnel column headers.

## Campaign Card Design

Each campaign card has:
- **Card top row** with padding-bottom border separator:
  - Campaign number in a visible chip (white text, dark background with border)
  - Format badge (color-coded by format type)
  - Budget pill (teal-tinted, right-aligned)
- **Campaign name** (bold, Space Grotesk)
- **Campaign meta** (DM Sans, muted color, with bold labels)

Format badge colors:
- In-feed: blue tint
- Text: gray tint
- Spotlight: purple tint
- LGF: teal tint
- Follower: yellow tint
- Search: gold tint
- Meta formats: purple tint
- Setup: orange tint

## Google Keyword Formatting

When Google search campaigns include keywords:
- Use uniform text formatting for all keywords (no colored badges or tags)
- Mark UVP-edge terms with an asterisk (*) after the keyword
- Add a single footnote below the keyword list: "* UVP edge — [brief explanation]. LP: /[landing-page]"
- Use 2-column layout for keyword lists within cards
- Prefix each keyword with "› " in muted color

## Conditional Logic

- **If LinkedIn only:** Remove Google and Meta sections. All funnel stages are LinkedIn-only columns.
- **If no Google:** Remove Google column from funnel view. Remove Google channel sections from months.
- **If no Meta:** Remove Meta column and sections. Note in "Not Building Yet" section.
- **If budget under $5K/mo total:** Simpler build. Fewer campaigns. May be 2 channels only.
- **If budget $10K+ total:** More campaigns per month. Potentially 3+ cold segments. Consider programmatic.
- **If cold Meta is in scope:** Add Meta to TOF funnel stage. Show Meta cold campaign under purple banner in the launch month.
- **If brand defense is active Day 1:** Add to Google section in appropriate month. Otherwise add to "Not Building Yet" with trigger condition.

## Writing Rules

- **Client-facing voice.** Professional but direct. No fluff. Written for Hannah AND Ryan.
- **Every number is defensible.** Budget math adds up. Campaign counts match across views.
- **Two views, same campaigns.** View 01 (chronological) and View 02 (by funnel stage) must show the exact same campaigns. Cross-check before finalizing.
- **Channel banners on every month.** No orphan campaign cards without a branded channel header.
- **Keywords are directional.** Always note "validates Phase 0 in Google Keyword Planner" unless actual Keyword Planner data was used.
- **Flag assumptions.** If CRM size is unknown, say so. If search volume is estimated, say so.

## After Creation

1. Verify file renders in browser (open and spot-check)
2. Cross-check: campaign count in footer matches actual campaigns in the document
3. Cross-check: budget math in budget bar matches sum of all campaign budgets + reserve
4. Cross-check: View 01 campaigns match View 02 campaigns (same IDs, same names)
5. Present the file
6. Brief summary: "Campaign build covers X campaigns across Y channels over 90 days with $Z total investment. Two views: chronological launch sequence and funnel-stage architecture."

## Reference: Always Advancing Example

The Always Advancing build (`AlwaysAdvancing_90Day_Campaign_Build.html`) is the gold-standard reference for this skill. It demonstrates:
- 11 campaigns across 3 channels (LinkedIn, Google Search, Meta)
- $24,900 media over 90 days with 5% reserve ($415/mo)
- Phase 0 + 3 months, with Month 2 as the big expansion month (4 new campaigns)
- Channel-grouped sections with SVG logos and colored banners
- Google keywords with uniform formatting and asterisk UVP markers
- Funnel view with Google in both TOF and BOF
- Ecosystem grid, DemandSense tiers, Impact Report diagnostics
- Graduation triggers and disciplined exclusions

When building for a new client, use this structure as the template and adapt the content.
