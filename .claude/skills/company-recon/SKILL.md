---
name: company-recon
description: "Use this skill whenever the user wants a fast strategic snapshot of a B2B company from a website URL. Triggers include 'company recon,' 'recon this company,' 'run recon on,' 'do a recon,' 'pre-call research,' 'quick read on this company,' 'who is this company,' 'profile this company,' 'tell me about this company,' or any time the user pastes a company URL and wants a senior-marketer read. Also triggers as the FIRST step before competitive-white-space, client-strategy-doc, pre-sale-strategic-advisory, or any client-facing strategy work where the team needs to know what the company does, who they sell to, and where the opportunity is. Even casual requests like 'check out [URL]' or 'what do these guys do' should trigger this skill. NOT the full executive snapshot (use client-exec-snapshot for that — that one pulls from uploaded files, Gmail, ClickUp, etc.). NOT the competitive analysis (use competitive-white-space after this runs)."
---

# Company Recon Skill

## What This Produces

A fast, professionally formatted `.docx` strategic snapshot of any B2B company built from just their website URL. Designed to give a senior marketer everything they need to understand the company, their market position, and where the opportunities are — in one document, in one pass.

Output is saved to `/mnt/user-data/outputs/[CompanyName]_Recon.docx` and presented to the user.

## When to Use / When NOT to Use

**Use this skill when:**
- User pastes a company URL and wants a quick read
- Pre-call research before a sales meeting or discovery call
- Quick competitive intel on a prospect, partner, or potential acquisition target
- Any time the input is just a URL (no uploaded files, no prior context)
- As Step 1 before `competitive-white-space`, `client-strategy-doc`, or `pre-sale-strategic-advisory`

**Do NOT use this skill when:**
- User has uploaded transcripts, intake forms, or onboarding files for a client — use `client-exec-snapshot` instead, which synthesizes from those sources
- User wants competitor comparison and white space analysis — use `competitive-white-space` (run this skill first, then that one)
- User wants a full strategy document with channel architecture — use `client-strategy-doc` or `client-onboarding-strategy`
- User wants a paid media audit — use `ads-audit`

## Inputs Required

Minimum: **one company URL**. That's it.

Optional helpful additions:
- Specific pages to inspect (pricing, case studies, blog)
- Why we're researching them (sales prospect, acquisition target, partner, competitor)
- LinkedIn company URL if they want LinkedIn-specific signals included

## Workflow Overview

Four steps. **For full procedural detail, read `references/workflow.md`.**

1. **Gather source material** — parallel `web_fetch` on the homepage plus 2-4 high-value pages (pricing, about, case studies, blog). Parallel `web_search` for: LinkedIn presence, competitors / "vs" content, funding & headcount signals, recent news or press.
2. **Read for signal** — what they sell, who they sell to, how they price, what proof they have, what's missing from the site, who they compete with, and what stage of marketing maturity they're at.
3. **Synthesize the analysis** — pull out the non-obvious observation. The recon's value is not in summarizing the site; it's in surfacing what a senior marketer would notice on a third read.
4. **Generate the .docx** — read `/mnt/skills/public/docx/SKILL.md` for current patterns, then follow `references/docx-implementation.md` for the styling tokens and helpers this skill uses.

## Document Structure

Eight sections plus the cover. **For full structure, content rules per section, and tone notes, read `references/document-specification.md`.**

1. **What They Do** — service or product model, history, scale
2. **Ideal Customer Profile** — who they sell to, by industry, size, role, geography
3. **Product or Service Mapping** — what's actually being sold, with tiering or modules
4. **Market Positioning & Differentiators** — claimed positioning, real positioning, proof depth
5. **Active Marketing Channels** — what's running, what's clearly missing
6. **Messaging by Buying Stage** — Unaware / Aware / Engaged
7. **Competitive Landscape Summary** — 3-5 names, one-line each, with the strategic read
8. **Strategic Observations & Opportunities** — the non-obvious insight section; this is where the document earns its keep

## Writing Rules

- **Tone:** Executive-ready, neutral, confident. No hype, no filler, no consultant-speak.
- **No em dashes.** Use commas, periods, or colons. Justin's preference is hard rule.
- **No emojis.**
- **No source links or full URLs in the body.** Cite evidence briefly inline: (site), (G2), (case study), (press), (LinkedIn).
- **No code blocks** in the output document.
- Short paragraphs (2-3 sentences max) or bullet lists.
- **Bold** for emphasis sparingly.
- Tables for structured / comparative content (pricing tiers, ICP segments).
- **Do not invent data.** If unknown, write "Unknown" or omit cleanly. Inference is allowed if labeled as inference.
- The Strategic Observations section is where you earn the read. At least one bullet must be a non-obvious insight a senior marketer would notice that the company itself probably hasn't articulated.
- One file. Sectioned cleanly. No appendices.

## Speed and Quality Notes

- Do NOT ask clarifying questions if a URL was provided. Just go.
- Run web fetches and searches in parallel. Aim for 3-6 tool calls total in Step 1.
- Skip web_search entirely if the homepage answers everything (e.g., very small, clearly-positioned company). Quality over volume.
- After generating the .docx, give a brief 2-4 sentence summary in chat highlighting the biggest takeaway, then present the file. Do not reproduce the full document in chat.
- If the recon is being run as part of a chain (recon → white space → strategy), say so in the chat preamble so the user knows what's coming next.

## Reference Files

When you need the depth, read these:
- `references/workflow.md` — full 4-step procedural walkthrough
- `references/document-specification.md` — section-by-section content rules and design tokens
- `references/docx-implementation.md` — docx-js code patterns this skill uses (NAVY, DARK_GRAY, section headers, bullets, validation)
