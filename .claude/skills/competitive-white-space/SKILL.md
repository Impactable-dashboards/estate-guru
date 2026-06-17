---
name: competitive-white-space
description: "Use this skill whenever a user wants a competitive analysis, white space analysis, competitive positioning review, messaging gap analysis, or competitor comparison for a B2B company. Triggers include 'competitive analysis,' 'white space,' 'competitor review,' 'how do we compare,' 'what are competitors saying,' 'positioning analysis,' 'messaging overlap,' 'competitive landscape,' 'find the gaps,' or any variation where the user wants to understand what competitors are saying, what nobody is saying, and where the positioning opportunities are. Also triggers when the user provides competitor URLs or names and wants a strategic comparison, or says 'run the competitors' / 'do the competitive piece.' Typically runs AFTER company-recon."
---

# Competitive White Space Skill

## What This Produces

A professionally formatted `.docx` competitive white space analysis that goes beyond "who the competitors are" to surface what everyone is saying (saturated messaging), what nobody is saying (white space), and where the client can own differentiated positioning. This is the analysis that turns generic competitive intel into actionable messaging and targeting strategy.

Output is saved to `/mnt/user-data/outputs/[ClientName]_Competitive_White_Space.docx` and presented to the user.

## When to Use / When NOT to Use

**Use this skill when:**
- User wants a competitive analysis or white space review
- User provides competitor URLs or names
- User says "run the competitors" or "do the competitive piece" after a company recon
- User wants to know what messaging gaps exist in a market
- Pre-strategy work before building campaigns, content, or positioning

**Do NOT use this skill when:**
- User wants a single-company overview from a URL → use `company-recon`
- User wants a full client strategy document → use `client-strategy-doc`
- User wants prospect-facing audience slides → use `audience-targeting-report`

For boundary detail and decision rules, see `references/skill-relationships.md`.

## Prerequisites

Works best when run AFTER `company-recon` has been completed for the client. The recon provides the client context (what they do, who they sell to, how they're positioned) that makes the white space analysis actionable.

If no client recon exists, the skill still works — Sections 5, 6, and 7 are reframed as market-level recommendations (see `references/skill-relationships.md` for the framing details).

## Input Handling

Accepts multiple input formats:

1. **Competitor URLs provided** — fetch each site directly. Best input.
2. **Competitor names provided** — search for each company, find their site, then fetch.
3. **Client URL + "find competitors"** — run searches for the client's competitors first, identify 3-5, then research each.
4. **No specific competitors named but client context exists** — use the recon context to search for competitors by category, ICP overlap, and market positioning. Identify 3-5 most relevant.

Aim for 3-5 competitors. More than 5 dilutes the analysis. Fewer than 3 limits pattern detection.

## Workflow Overview

Four steps. **For full procedural detail, read `references/workflow.md`.**

1. **Identify competitors** (skip if URLs provided). Search for `[client] competitors`, `vs`, `alternatives`. Select 3-5 with direct ICP overlap.
2. **Research each competitor** — parallel website fetches (homepage, about, products, pricing, case studies) plus parallel web searches (G2 reviews, funding/scale, "[name] competitors").
3. **Synthesize the analysis** through the Evaluation Lens (positioning vs. execution, tech vs. services, audience fit, support depth, signal blindness, entanglement). The Messaging Saturation Map and White Space Analysis are the highest-value outputs.
4. **Generate the .docx** — read `/mnt/skills/public/docx/SKILL.md` and follow `references/docx-implementation.md` for the technical patterns this skill relies on.

## Document Structure

The output document has 9 sections plus a cover/header. **For full structure, fields, tables, and per-section content rules, read `references/document-specification.md`.**

1. **Competitor Profiles** — one card per competitor, two-column table layout
2. **Comparison Matrix** — at-a-glance side-by-side table
3. **Messaging Saturation Map** — what EVERYONE is saying
4. **White Space Analysis** — what NOBODY is saying (highest-value section)
5. **UVP Direction** — built from the white space, not from client's existing messaging
6. **Pain Points Uniquely Solvable** — tied back to white space gaps
7. **Targeting Priorities** — ICP priority matrix
8. **Messaging Hooks by Buying Stage** — Unaware / Aware / Engaged
9. **Key Takeaways** — 5-8 executive-level bullets

## Writing Rules

- **Tone:** Executive-ready, neutral, confident. No hype, no filler.
- **No em dashes.** Use commas, periods, or colons.
- **No emojis.**
- **No source links or full URLs in the body.** Cite evidence briefly inline: (site), (G2), (case study), (press), (LinkedIn).
- **No code blocks.**
- Short paragraphs (2-3 sentences max) or bullet points.
- **Bold** for emphasis sparingly.
- Tables for structured/comparative data.
- **Do not invent data.** If unknown, write "Unknown" and move on.
- Use competitors' own wording sparingly (short quotes only) to avoid spin. Paraphrase by default.
- Every line must clarify either focus (who to target) or difference (why to choose the client).
- No hedging. Be direct. If something is inferred, note the basis once and move on.
- White space between sections for readability.

## Speed and Quality Notes

- Do NOT ask clarifying questions about competitors if URLs are provided. Just go.
- If only company names are given (no URLs), search and confirm the right company before deep research. A quick "confirming these are the right companies" is acceptable.
- Run web fetches and searches in parallel across competitors wherever possible.
- After generating the .docx, provide a brief 2-3 sentence summary in chat highlighting the top white space finding, then present the file. Do not reproduce the full document in chat.

## Reference Files

When you need the depth, read these:
- `references/workflow.md` — full 4-step procedural walkthrough
- `references/document-specification.md` — design tokens + 9-section content rules
- `references/docx-implementation.md` — docx-js technical rules for this skill's tables/layout
- `references/skill-relationships.md` — boundary matrix vs. company-recon, client-strategy-doc, audience-targeting-report
