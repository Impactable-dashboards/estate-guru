---
name: client-exec-snapshot
description: "Use this skill whenever a user creates a new project for a client and dumps documents, transcripts, notes, or onboarding data and wants a prep report, executive snapshot, or client overview. Also triggers when the user says 'prep me for this client,' 'create an executive snapshot,' 'client brief,' 'impact report prep,' 'account review,' or 'help me understand this client.' This skill gathers data from project files, Gmail, ClickUp, Slack, and the web to produce a comprehensive .docx Executive Snapshot document. Use this skill BEFORE using client-strategy-doc or any audience/deck skills. This is the research and synthesis step that precedes strategic planning. Even if the user just says 'go through all this' or 'summarize this client' after uploading files, trigger this skill."
---

# Client Executive Snapshot Skill

## What This Produces

A polished .docx Executive Snapshot document that synthesizes all available client data into a single reference document. This is the FIRST deliverable when onboarding a new client project or prepping for a strategic review. It gives any reader (internal strategist, account manager, or executive) a complete picture of the client, their performance, and the state of the engagement.

This is NOT a strategy document. It is a research and synthesis document. Strategy comes after.

## When to Use

- User creates a new project and uploads client files (contracts, SOWs, proposals, transcripts, reporting)
- User says "prep me for this client" or "help me understand this account"
- User wants an executive snapshot, account review, or impact report prep
- User needs to brief someone on a client quickly
- Before creating a strategy doc, audience deck, or 90-day plan

## Workflow (Follow This Order)

### Phase 1: Read All Project Files

Read every file in `/mnt/project/` systematically. Categorize what you find:

1. **Contracts/SOWs/Agreements** — Extract: services purchased, management fees, ad budgets, contract dates, special terms, credits, commitments
2. **Proposals** — Extract: what was pitched, pricing tiers, projected outcomes
3. **Intake Forms (ImpactRx)** — Extract: company info, ICP, goals, competitors listed, current marketing activity, assets, budget expectations
4. **Call Transcripts/Loom Transcripts** — Extract: client concerns, stated goals, frustrations, specific requests, tone/sentiment
5. **Reporting (Monthly/Multichannel)** — Extract: channel performance data, KPIs, trends
6. **KPI Trackers/Spreadsheets** — Extract: spend, impressions, clicks, CPC, CTR, conversions, cost per conversion by channel by month
7. **Leads Databases** — Extract: volume, source attribution if available
8. **Channel Journals/Notes** — Extract: strategy pivots, optimization notes, recommendations made
9. **Outreach Scripts/LLG docs** — Extract: messaging in market, target personas, offers being promoted

For spreadsheets, use Python (openpyxl) to read all sheets and extract data programmatically.

### Phase 2: Search External Tools for Context

Search these tools for recent activity (last 30 days priority, last 90 days secondary):

**Gmail:**
- Search for client company name
- Search for client contact name(s)
- Look for: meeting recaps (Fathom summaries), internal strategy discussions, client emails, calendar invites

**ClickUp:**
- Search for client company name
- Look for: open tasks, recent comments, task assignments, project structure

**Slack (if connected):**
- Search for client company name in channels
- Look for: recent discussions, team updates, channel-specific reports

**Google Drive (if connected):**
- Search for client company name
- Look for: shared docs, strategy documents, reporting decks

Extract key context from each source. Do not reproduce full emails or messages. Synthesize.

### Phase 3: Website and Market Research

**Client Website:**
- Fetch the client's main website URL (from intake form, proposal, or project files)
- Visit: homepage, services/products page, about page, pricing page (if public), blog/resources
- Extract: positioning, messaging, offers, lead magnets, conversion paths, target audience signals
- Note: How they describe themselves, their value prop, their tone

**Client LinkedIn Company Page (if identifiable):**
- Note follower count, posting frequency, content themes

**Competitor Research (Medium Depth — Top 5-7):**
- Identify competitors from: intake form, client mentions in transcripts, or web research if none listed
- For each competitor, research:
  - Website: positioning statement, key messaging, target audience, pricing model (if public)
  - LinkedIn: company page presence, follower count, content activity
  - Ad Library: Check Meta Ad Library and LinkedIn Ad Library for active ads (note messaging themes, offers, creative approaches)
- Produce a comparison summary (not a full audit)

### Phase 4: Generate the Document

Use the docx skill (npm docx-js) to create a professionally formatted .docx file.

## Document Structure (13 Sections)

### Section 1: What the Company Does
- 2-3 sentences. What problem they solve, who they solve it for, nature of the business model.
- Frame around the buyer's problem, not company features.
- Validate against website research.

### Section 2: Who They Target
- **Firmographics:** Company size, revenue bands, industries, geography
- **Key Decision-Making Roles:** Titles grouped by Economic Buyers, Operational Owners, Influencers
- **Buying Process:** Committee-based or single decision-maker, sales cycle length if known

### Section 3: Account Timeline and Milestones
- When they signed with Impactable
- Contract start date and term
- Channel launch dates (each channel separately)
- Key pivots, pauses, or strategy changes
- Current engagement status (active, at risk, expanding, etc.)
- Present as a clean timeline or table

### Section 4: How They Are Different
- Core advantages (3-5 bullets)
- What buyers choose them for over competitors
- Proof formats available (case studies, certifications, data, testimonials)
- Frame as ownable differentiators, not generic claims
- Cross-reference with competitor research

### Section 5: Competitor Landscape (Top 5-7)
- Summary table with columns: Competitor | Positioning | Target Audience | Key Messaging | Pricing Model | LinkedIn Presence | Active Ads (Y/N) | Strategic Take
- 3-5 bullet Key Takeaways: where our client wins, where competitors are stronger, whitespace opportunities
- Note any messaging overlap (what everyone says) vs. true differentiators

### Section 6: Current Marketing Channels and Performance Snapshot
- **Per-channel summary table** with columns: Channel | Monthly Spend | Key Metric 1 | Key Metric 2 | Trend | Status
- For each active channel, 2-3 sentence performance narrative
- Include: paid (LinkedIn, Meta, Reddit, Google, Programmatic), organic (TL content, social), outreach, email
- Note what is working, what is underperforming, and what is untested
- Use actual data from KPI trackers and reporting files

### Section 7: Attribution and Measurement Gaps
- What tracking is in place (pixels, UTMs, CRM integration, conversion events)
- What we CAN prove with current data
- What we CANNOT prove (and why it matters)
- Recommendations for closing measurement gaps
- This section is critical for at-risk accounts where attribution is questioned

### Section 8: Client Goals and Objectives
- Primary marketing/growth goals in their language
- What success looks like to them (stated in transcripts or intake)
- Any budget constraints, timeline pressure, or hard limits
- Note any disconnect between stated goals and current strategy

### Section 9: Current Assets and Underutilized Resources
- **Active assets:** Website traffic levels, company page following, email list size, content library
- **Underutilized assets:** Paid creative not yet delivered, content that could be repurposed, data sources not yet connected
- **Gaps:** What is missing that would improve performance (tracking, creative, landing pages, offers)

### Section 10: Messaging in Market vs. Recommended by Funnel Stage

**Currently Running:**
- What messaging/offers are active in each channel
- What scripts are being used in outreach
- What creative themes are in rotation

**Recommended by Funnel Stage (if gaps exist):**
- **Unaware:** Problem framing, education, category awareness
- **Aware:** Differentiation, credibility, social proof
- **Engaged:** Conversion, risk removal, specific offers

**Rules:**
- Do NOT invent offers/assets that don't exist
- Clearly mark suggestions with "[Suggestion]" prefix
- Work with what the client actually has

### Section 11: Impactable Services and Budget
- Service tier purchased
- Management fees (itemized by channel/service)
- Ad spend budgets (by channel)
- Creative/content scope
- Engagement duration and renewal date
- Any credits, SOW gaps, or billing issues
- Total monthly cost to client (management + ad spend)

### Section 12: Risk Factors and Open Questions
- What could cause churn or downsell
- Unresolved client concerns (from transcripts, emails)
- Open questions the team needs to answer
- Dependencies or blockers
- Sentiment assessment (Green/Yellow/Red with rationale)

### Section 13: Key Strategic Notes
- 5-10 bullet points capturing critical context for internal alignment
- Include: team suggestions already made, ideas from pod meetings, any commitments made to the client
- Note what decisions need to be made and by when

## Formatting Rules

### Document Design
- **Font:** Arial throughout
- **Title:** 24pt bold, dark navy (#1B3A5C)
- **Section Headers (H1):** 16pt bold, dark navy (#1B3A5C), with spacing above
- **Subsection Headers (H2):** 13pt bold, dark gray (#333333)
- **Body text:** 11pt, dark gray (#333333), 1.15 line spacing
- **Tables:** Light gray header row (#E8E8E8), alternating white/light gray rows, thin borders
- **Page size:** US Letter with 1-inch margins
- **Footer:** "Prepared by Impactable" right-aligned, light gray

### Writing Rules
- **Tone:** Confident, consultative, executive-ready. Written for CMO/CEO level readers.
- **No em dashes.** Use commas, periods, or colons.
- **No emojis.**
- **No source links or reference doc paths.** Clean output only.
- **No code blocks.**
- **Short paragraphs** (2-3 sentences max) or bullet points.
- **Bold** for emphasis sparingly.
- **Tables** for structured/comparative data.
- **Do not invent data.** If unknown, write "TBD" or "To be confirmed."
- White space between sections for readability.

## Output

Generate the .docx file using docx-js (follow the docx skill at `/mnt/skills/public/docx/SKILL.md` for technical implementation). Save to `/mnt/user-data/outputs/` and present to the user.

File naming convention: `[Client Name] - Executive Snapshot - [Month Year].docx`
Example: `Simple Profit - Executive Snapshot - March 2026.docx`
