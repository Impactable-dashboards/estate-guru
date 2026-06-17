---
name: messaging-creative-diagnostic
description: >
  Create a Messaging and Creative Performance diagnostic report analyzing which messaging angles, ad copy, headlines, and content themes drive engagement and conversions across LinkedIn and Google. This is Layer 2, Report 4 of the quarterly diagnostic architecture, built BEFORE the Impact Report. Triggers on: 'messaging diagnostic,' 'creative diagnostic,' 'messaging performance,' 'ad copy analysis,' 'which messaging works,' 'what copy converts,' 'headline performance,' 'messaging angles,' 'creative intelligence,' 'what resonates,' 'content performance,' 'search term analysis,' 'organic discovery,' 'which ads work,' or when the user has LinkedIn Campaign Manager creative exports, Google search term data, or Search Console data and wants to understand what messaging converts. Also trigger when building the Impact Report and the messaging slide needs data. Fire even for casual requests like 'what copy is working' or 'which headlines convert' or 'do we have any messaging data.'
---

# Messaging & Creative Performance Diagnostic

## What This Report Answers

One question: **"What messaging resonates, with whom, and what should we test next?"**

This is NOT a format performance report (that's covered in the broader creative analysis). This report analyzes the actual words, hooks, angles, and themes in ad copy, search terms, and organic content to determine which messages drive action and which waste spend.

## When to Build This

- Quarterly, as Report 4 of the diagnostic architecture (after Audience, Account Intelligence, and Channel Efficiency)
- Before any Impact Report (the Impact Report summarizes findings from this report)
- When creative refresh is needed and the team needs data on what to write next
- When persona-specific messaging is being developed for the first time
- When the Impact Report needs a "Creative and Content Intelligence" slide (like YellowBird slide 9)

## Required Data Sources

### MUST HAVE (report cannot be built without at least one):

1. **LinkedIn Campaign Manager Creative Performance Export**
   - File: Usually named `account_[ID]_creative_performance_report.csv`
   - Encoding: UTF-16, tab-separated
   - Key columns: `Ad Introduction Text`, `Ad Headline`, `Ad Name`, `Campaign Name`, `Ad Set Name`, `Total Spent`, `Impressions`, `Clicks`, `Conversions`, `Reactions`, `Comments`, `Shares`, `Video Views`, `Video View Rate`
   - Skip the first 5 rows (metadata headers)
   - This is the PRIMARY data source for messaging angle analysis

2. **Google Ads Search Terms via Windsor.ai**
   - Connector: google_ads
   - Fields: `search_term_view_search_term`, `campaign`, `clicks`, `impressions`, `spend`, `conversions`
   - Filter: clicks > 0
   - This shows how prospects actually search for the client

3. **Google Search Console Organic Queries via Windsor.ai**
   - Connector: searchconsole
   - Fields: `query`, `clicks`, `impressions`, `ctr`, `position`
   - Filter: clicks > 2
   - This shows what content Google sends organic traffic for

### NICE TO HAVE:
4. **Campaign-level creative data** (the `20260420_162744.csv` style files from DemandSense)
   - Useful for format-level analysis (TL Image vs TL Video vs Spotlight) when the full creative export doesn't separate formats cleanly
5. **Audience Segment Intelligence Report** (Report 1 from diagnostics)
   - Needed for the persona-to-messaging map section
   - Provides the discovered buyer personas with their cost-per-conversion data

## Data Processing Workflow

### Step 1: Parse LinkedIn Ad Copy Data

```python
# Read the UTF-16 tab-separated creative export
df = pd.read_csv(filepath, encoding='utf-16', sep='\t', skiprows=5, on_bad_lines='skip')

# Clean numeric columns
for col in ['Total Spent','Impressions','Clicks','Conversions','Reactions','Comments','Shares']:
    df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)

# Aggregate by unique creative (headline + intro + campaign)
agg = df.groupby(['Ad Introduction Text','Ad Headline','Campaign Name','Ad Set Name']).agg({
    'Total Spent':'sum','Impressions':'sum','Clicks':'sum','Conversions':'sum',
    'Reactions':'sum','Comments':'sum','Shares':'sum'
}).reset_index()

agg['CTR'] = (agg['Clicks']/agg['Impressions']*100).round(3)
agg['CPC'] = agg.apply(lambda r: r['Total Spent']/r['Clicks'] if r['Clicks']>0 else 0, axis=1)
agg['Social'] = agg['Reactions'] + agg['Comments'] + agg['Shares']
```

### Step 2: Classify Messaging Angles

Every ad must be classified into a messaging angle. Build a classifier function based on headline and copy keywords. Common angles for B2B LinkedIn:

- **Retargeting Value Prop** - Headlines about converting website traffic, retargeting, remarketing
- **Social Proof / Authority** - "Trusted by X," bold claims, founder voice content
- **Educational / Framework** - "How to," "Step by step," "Framework," educational hooks
- **Personalized Retargeting** - Uses %FIRSTNAME% tokens
- **Cross-Channel** - Google + LinkedIn, multi-channel messaging
- **Direct CTA / Conversion** - "Book a call," "No lead gen forms," direct action
- **Product / Feature** - Specific product features, pricing, demos
- **Thought Leader Image** - Promoted organic posts (image format)
- **Thought Leader Video** - Promoted organic posts (video format)
- **Newsletter / BOF** - Newsletter subscribe, bottom-of-funnel content offers

The classifier checks Ad Set Name first (for TL, Follower, Text, Spotlight designations), then headline keywords, then intro text keywords. Customize the categories per client based on what's actually in their account.

After classification, aggregate performance by angle:
```python
angle_summary = agg.groupby('Angle').agg({
    'Total Spent':'sum','Impressions':'sum','Clicks':'sum','Conversions':'sum',
    'Social':'sum','Ad Headline':'count'
}).reset_index()
# Calculate CTR, CPC, CPA per angle
# Sort by conversions or CPA
# Assign verdicts: Scale, Refine, Test More, Hold, Cut, Reduce
```

### Step 3: Pull Google Search Term Data

```python
# Via Windsor.ai
fields = ["search_term_view_search_term", "campaign", "clicks", "impressions", "spend", "conversions"]
filters = [["clicks", "gt", 0]]
```

Categorize search terms into intent tiers:
- **Tier 1: Brand Search** - Company name, founder name, branded variations
- **Tier 2: High-Intent Service** - "[service] agency," "[service] expert," "[service] consultant"
- **Tier 3: Mid-Intent / Exploration** - "[topic] help," "[platform] marketing," broader queries
- **Tier 4: Wrong Intent (Waste)** - Terms that show the searcher wants something completely different

### Step 4: Pull Search Console Organic Data

```python
# Via Windsor.ai
fields = ["query", "clicks", "impressions", "ctr", "position"]
filters = [["clicks", "gt", 2]]
```

Analyze for:
- Top non-brand organic keywords
- Content themes that drive organic discovery
- Position opportunities (ranking 3-10 where improvement could 3-5x traffic)
- Gap: what organic topics drive traffic but have no conversion path

### Step 5: Build the Persona-to-Messaging Map

If the Audience Segment Intelligence Report exists, pull the discovered buyer personas and map current vs recommended messaging:

For each persona:
- Current messaging: What they're seeing now (usually "same as everyone else")
- Recommended angle: What should work based on their role in the buying committee
- Test headline: A specific headline to test
- Expected impact: If this persona converts at $X with generic messaging, persona-specific should reduce CPA by 20-40%

## Report Sections (7 Sections)

### Section 1: Hero Stats
- Messaging angles tested (count)
- Best angle CPA
- Worst angle CPA
- Search terms analyzed
- Organic keywords ranked

### Section 2: Messaging Angle Rankings
Table with columns: Angle, Spend, Impressions, Clicks, CTR, CPC, Conversions, CPA, Verdict
Verdict logic:
- Scale: CPA below account average AND 3+ conversions
- Refine: Mixed results (some headlines work, others don't within the same angle)
- Test More: Promising early signal but sample size too small (under 3 conversions)
- Hold: Performing at average, no clear signal
- Cut: Above-average CPA with 0-1 conversions AND $200+ spend
- Reduce: High clicks but poor conversion rate (clicks don't translate to action)

Include insight box explaining the key finding (what's the biggest CPA gap between angles and why).

### Section 3: Top Converting Headlines
Card layout showing every headline that drove at least one conversion, ranked by conversion volume. Each card shows:
- Headline text
- Intro/copy text
- Conversions, CPA, clicks, CTR
- Which messaging angle it belongs to
- Why it works (brief analysis)

### Section 4: Thought Leader Ads Analysis
Since TL ads promote organic posts, the "copy" IS the post content. This section covers:
- TL Image vs TL Video performance (CTR, CPC, VVR)
- The engagement gap between TL content and traditional ad copy (usually 10-30x)
- Insight: founder voice outperforms ad copy, so the creative strategy should prioritize producing promotable posts

### Section 5: Google Search Intent Map
Three-tier card layout:
- Tier 1: Brand Search (converting, shows LinkedIn-to-Google flywheel)
- Tier 2: High-Intent Service (converting, shows what terms to bid on)
- Tier 3: Wrong Intent / Waste (not converting, shows what to cut)
Include specific search terms with clicks and conversions.

### Section 6: Organic Content Discovery
Bar chart of non-brand organic keywords by clicks. Analysis of:
- What content themes drive organic traffic
- Position opportunities (terms at position 3-10 where dedicated content could move to #1)
- Content gap: organic traffic goes to educational content but no conversion-focused pages rank
- Content to create: specific pillar pages based on organic keyword clusters

### Section 7: Persona-to-Messaging Map (THE GAP)
Four persona cards (from Audience diagnostic) showing:
- Current messaging (usually "same as everyone")
- Recommended messaging angle based on persona's buying committee role
- Specific test headline
- Expected CPA improvement

Include insight box on the biggest creative optimization available (usually: building persona-specific ad copy to close the CPA gap between best and worst converting personas).

### Section 8: Five Messaging Priorities
Five specific action cards for next quarter, each traced to a finding:
1. Scale the winning angle with new headline variants
2. Build persona-specific ad copy
3. Content strategy based on organic discovery data
4. Kill waste (wrong-intent campaigns, broken campaigns)
5. Test the under-explored angle with strongest early signal

## Output Format

**Interactive HTML Dashboard** using dark theme with Impactable brand colors. Use the impactable-brand skill for brand tokens. Structure:
- Fixed header with report title and badge
- Hero stats row
- Sections with cards, tables, bar charts, insight boxes
- Ad cards for individual headline analysis
- Persona cards for the messaging map
- Footer with data source attribution

Save to: `/mnt/user-data/outputs/[Client]_Messaging_Creative_Performance.html`

## Writing Rules

Same rules as all Impactable diagnostics:
- Do NOT use em dashes
- Do NOT use banned AI vocabulary
- Do NOT invent data
- Lead with findings, not methodology
- Be honest about gaps
- Name specific headlines, search terms, and angles
- Include verdicts (Scale, Refine, Test, Hold, Cut, Reduce) for every angle
- The persona-to-messaging map is the MOST IMPORTANT section: it's the one that drives creative strategy

## Cross-Skill Dependencies

- `impactable-brand` for brand tokens and colors
- `linkedin-ads` for LinkedIn campaign analysis patterns
- `google-ads` for Google Ads search term context
- Audience Segment Intelligence Report (diagnostic 1) for discovered personas
- Channel Efficiency Report (diagnostic 3) for verified spend data
- `impact-report` skill consumes this report's findings for the messaging slide

## Key Lessons from Building This

1. **Windsor.ai times out on LinkedIn ad copy fields** (`share_text`, `sponsored_creative_content_commentary`). Use the Campaign Manager Creative Performance Export CSV instead. It has `Ad Introduction Text` and `Ad Headline` which is what we need.

2. **TL ads don't have traditional "copy"** because they promote organic posts. The post content IS the copy. Analyze TL performance at the format level (CTR, CPC, VVR) and note that founder voice content outperforms traditional ad copy by 10-30x.

3. **Google search terms reveal intent mismatches** that LinkedIn data can't show. Always pull search terms to validate whether Google campaigns are reaching the right intent.

4. **Search Console organic data reveals the content discovery engine** that feeds TOF for free. Always include this to show which pillar content to double down on.

5. **The persona-to-messaging map is the deliverable the client cares about most** (like YellowBird slide 9). Without it, the report is just data. With it, the report drives creative strategy for the next quarter.
