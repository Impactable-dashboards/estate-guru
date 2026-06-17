# Company Recon — Workflow

Four steps. Aim to finish the whole recon in one pass with no clarifying questions if a URL was provided.

---

## Step 1 — Gather Source Material

Run in parallel. Don't serialize tool calls unless one depends on another.

### Primary fetches (always)
- `web_fetch` the **homepage**
- `web_fetch` 2-4 high-value pages, picking from: `/pricing`, `/about`, `/services`, `/solutions`, `/products`, `/case-studies`, `/customers`, `/blog`, `/team`

### Secondary searches (usually)
- `web_search`: `[company name] LinkedIn` — surfaces the LinkedIn company page, headcount band, recent posts
- `web_search`: `[company name] competitors` OR `[category] alternatives` — surfaces who the market puts them next to
- `web_search`: `[company name] funding employees` — surfaces scale signals, news mentions
- `web_search`: `[company name] reviews` — surfaces G2, Capterra, third-party validation (only if SaaS)

### Skip rules
- Skip secondary searches if the homepage and a single sub-page answer everything (very small or clearly-positioned company)
- Skip pricing fetch if the homepage clearly shows "Book a Demo" with no pricing (it's almost certainly hidden, not worth a 404)
- Skip blog fetch if there's no obvious content marketing motion visible from the homepage nav

### Quality bar
3-6 total tool calls in Step 1. More than 8 is over-research for a recon. If you find yourself wanting to fetch a 9th URL, you're rebuilding `client-exec-snapshot`, not running a recon.

---

## Step 2 — Read for Signal

Before drafting anything, mentally answer these eight questions. The document is just a clean write-up of the answers.

1. **What do they sell, exactly?** Product, service, hybrid? One product or a stack?
2. **Who do they sell to?** Industry, size, role, geography. Cite where you saw it (homepage hero, case study list, customer logos).
3. **How do they price?** Tiered, custom-quoted, hidden, freemium, usage-based?
4. **What proof do they have?** Logos, named case studies, quantified results, third-party reviews, press coverage.
5. **What channels are they running?** Visible from the site: SEO content, paid (UTMs/retargeting pixels visible), webinars, partnerships, podcasts, social. What's missing that you'd expect?
6. **Who do they compete with?** From the search results, from "vs" content others have written, from category language.
7. **What stage of marketing maturity are they at?** Use the Marketing Maturity Mountain framing if it applies: Validate, Ramp, Reach, Supply, Sustain.
8. **What's the non-obvious read?** What would a senior marketer notice on a third read that the company itself probably hasn't articulated? This is the most important question.

---

## Step 3 — Synthesize the Analysis

The recon's value is not in summarizing the website. The user can read the website. The value is in:

- **Naming the actual positioning**, which is often different from the claimed positioning
- **Surfacing the gap** between what they're saying and what they have proof of
- **Identifying the structural opportunity** a competitor or partner could exploit
- **Flagging the maturity stage** so downstream strategy work is calibrated correctly

If the Strategic Observations section reads like a summary of the homepage, the recon failed. Push for at least one observation that would surprise the founder.

### Examples of good non-obvious observations

From the DemandSense recon:
> "DemandSense is quietly building a proprietary B2B identity graph (280M+ profiles) through the WebID and Prospector modules. If they can prove match accuracy at scale, this becomes a defensible data asset that underpins not just visitor ID but audience creation, enrichment, and potentially a data marketplace play down the line."

From the Amplisell recon:
> "The 'Amazon B2B' use case is almost entirely absent from competitor messaging, despite Amazon Business being a $35B+ buyer channel. A full-service agency that owns the B2B-on-Amazon narrative could carve a category of one without changing their service stack."

That kind of observation is the difference between a recon that gets shared internally and a recon that gets deleted.

---

## Step 4 — Generate the .docx

1. **Read `/mnt/skills/public/docx/SKILL.md`** for current docx-js patterns. Do not skip this — patterns change.
2. **Read `references/docx-implementation.md`** in this skill for the styling tokens and helper functions this skill uses (NAVY, DARK_GRAY, sectionHeader, bullets numbering, footer treatment).
3. Confirm `docx` is installed: `ls /usr/lib/node_modules/docx`. It usually is. If not, `npm install -g docx`.
4. Write the generator script to `/home/claude/recon.js`. Build the document section by section using the helpers from the implementation reference.
5. Run it: `cd /home/claude && node recon.js`.
6. Validate: `python /mnt/skills/public/docx/scripts/office/validate.py /home/claude/[CompanyName]_Recon.docx`.
7. Copy to outputs: `cp /home/claude/[CompanyName]_Recon.docx /mnt/user-data/outputs/`.
8. Call `present_files` with the output path.

### After presenting

Give the user a 2-4 sentence summary in chat highlighting:
- The biggest single takeaway (usually the strategic observation)
- One or two specific signal points that back it up
- If this recon is part of a chain (e.g., user asked for recon + white space + strategy), name what's coming next so they know the sequence

Do NOT reproduce the document content in chat. The file is the deliverable.
