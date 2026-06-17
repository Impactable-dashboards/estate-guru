# Company Recon — Document Specification

The output is one `.docx` file. Eight content sections plus a cover. This file documents what goes in each section, what the design tokens are, and the per-section content rules.

---

## Design Tokens

These mirror the existing Impactable docx patterns used in `competitive-white-space`, `client-strategy-doc`, and the prior recon runs. Keep them consistent across all strategy documents so client-facing materials look like one suite.

| Token        | Value     | Use                                    |
|--------------|-----------|----------------------------------------|
| NAVY         | `1A2B4C`  | Title, section headers                 |
| BLUE         | `1F77D0`  | Accent, links if any, divider          |
| DARK_GRAY    | `333333`  | Body text                              |
| MID_GRAY     | `777777`  | Subtitles, metadata                    |
| LIGHT_GRAY   | `EEF2F7`  | Table header row background            |
| ALT_GRAY     | `F8F9FB`  | Zebra-stripe alternate rows            |
| FONT         | `Arial`   | All body and headings                  |
| PAGE         | Letter, 1" margins on all sides        |
| FOOTER       | "Prepared by Impactable" right-aligned, 9pt, gray |

If `/mnt/skills/organization/impactable-brand/` is loaded into context, prefer its tokens over these defaults. The font may shift to Poppins/Open Sans per the brand kit. Always verify before generating.

---

## Cover Block

- **Company Name** — 24pt, bold, NAVY
- **Website** (lowercase, no http) — 11pt, MID_GRAY
- **One-line descriptor** — 11pt, DARK_GRAY ("Full-service Amazon agency serving product brands", "B2B SaaS for LinkedIn ad optimization", etc.)
- **Recon Date** — 10pt, MID_GRAY
- Horizontal rule before Section 1

Keep the cover tight. Four lines plus a divider. No logos, no graphics, no big banner.

---

## Section 1 — What They Do

What it covers: the actual business model, founding history if visible, scale signals.

Format: 1-2 paragraphs of prose. No bullets here.

Include:
- Service vs. product vs. hybrid
- Year founded or rebranded if visible
- HQ location if visible
- Scale signal: # employees (LinkedIn), # clients ("over 100 brands"), revenue band if known

Skip:
- Mission statements (those go nowhere)
- Marketing copy quotes longer than 8 words

---

## Section 2 — Ideal Customer Profile

What it covers: who they actually sell to, not who the homepage hero says they sell to.

Format: Tight bullet list, 4-7 bullets. Or a small 2-column table if the ICP is multi-segment.

Cover these dimensions:
- **Industry / vertical** — be specific (not "B2B")
- **Company size** — employees, revenue band, or "SMB / mid-market / enterprise"
- **Buyer role** — title, function, seniority
- **Geographic concentration** — if visible from case studies, customer logos, or language
- **Buying triggers** — what makes someone start looking for this (only if you can support it)

If you can't tell from the site, write "Inferred from case study sample: …" — don't fabricate.

---

## Section 3 — Product or Service Mapping

What it covers: what they actually sell, broken into tiers, modules, or service lines.

Format: Almost always a table. Two or three columns work best.

For services:
| Service Line      | What It Covers                    | Pricing Signal           |
|-------------------|-----------------------------------|--------------------------|
| Account Management| Day-to-day Amazon account ops     | Custom / not published   |

For products:
| Tier / Module     | Capabilities                      | Status                   |
|-------------------|-----------------------------------|--------------------------|
| Free              | WebID 50 credits/mo               | Live                     |
| Pro               | + Influenced revenue, AI co-pilot | Coming Soon              |

This is the section that makes the document scannable. Don't skip the table.

---

## Section 4 — Market Positioning & Differentiators

What it covers: how they position vs. how the market sees them vs. what they have proof of.

Format: 3-5 short paragraphs OR a labeled bullet structure.

Labels that work well:
- **Claimed positioning** — what the homepage hero / about page says
- **Effective positioning** — what's actually visible from the proof points
- **Genuine differentiators** — features, data, or service depth competitors don't have
- **Soft spots** — claimed differentiators with thin proof

This is where the recon starts to earn its keep. The gap between claimed and effective positioning is often the most useful insight in the whole document.

---

## Section 5 — Active Marketing Channels

What it covers: what motions are visibly running, and what's structurally absent.

Format: Two-column table or a labeled bullet list.

| Channel              | Activity Level         | Notes                                       |
|----------------------|------------------------|---------------------------------------------|
| SEO / Content        | High                   | Weekly blog, ranking on category keywords   |
| Paid Search          | Unknown / Likely       | UTMs visible on some pages                  |
| LinkedIn Ads         | Unknown                | LinkedIn page active but no ad signals      |
| Webinars / Events    | Low                    | One archived webinar, no upcoming           |
| Partnerships         | Visible                | Logos on homepage, integration page         |
| Outbound             | Unknown                | Not detectable from site alone              |

Always end this section with one sentence on what's clearly missing that a senior marketer would expect to see.

---

## Section 6 — Messaging by Buying Stage

What it covers: what they're saying to people at each awareness stage.

Format: Three labeled blocks. Short.

- **Unaware** (doesn't know they have the problem yet) — what content speaks to them?
- **Aware** (knows the problem, evaluating solutions) — what content speaks to them?
- **Engaged** (evaluating this vendor specifically) — what proof points speak to them?

If they're only speaking to one stage (very common), say so explicitly. That's the insight.

---

## Section 7 — Competitive Landscape Summary

What it covers: who the market puts them next to, and the one-line strategic read on each.

Format: Numbered list, 3-5 competitors. One line per competitor, one line of strategic read per competitor.

Example:
> **Channel Key** — full-service Amazon agency, 50+ employees, heavy case-study emphasis. Likely the most direct head-to-head competitor.

This is NOT a full competitive analysis. That's `competitive-white-space`. This section is just the orientation read. If the user wants depth, the next step is the white space skill.

---

## Section 8 — Strategic Observations & Opportunities

What it covers: the non-obvious read. This is the most important section.

Format: 4-7 bullets, each 2-3 sentences. Each bullet should be a discrete observation, not a paragraph of running prose.

Categories to consider (use what's relevant, don't force all of them):

- **Positioning gap** — claimed vs. effective
- **Proof gap** — claimed differentiators with thin evidence
- **Channel gap** — motion that should be running but isn't
- **Messaging gap** — buying stages they're not speaking to
- **Competitive vulnerability** — where a competitor could attack
- **Hidden asset** — something the company has that they haven't monetized or marketed
- **Maturity signal** — what stage of marketing maturity they're at, and what that implies
- **Roadmap risk** — features promised as "coming soon" that prospects might discount

**Bar for this section:** At least one bullet must be a non-obvious insight a senior marketer would notice that the company itself probably hasn't articulated. If every bullet is something you could get by reading the homepage twice, the recon failed.

---

## Footer

Right-aligned, 9pt, MID_GRAY: "Prepared by Impactable"

No page numbers (the document is usually short enough that they aren't needed). If it runs past 8 pages, add page numbers in the footer center.
