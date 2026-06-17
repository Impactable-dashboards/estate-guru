# Skill Relationships — when to use this vs. neighbors

Read this if there's any ambiguity about whether `competitive-white-space` is the right skill for the request.

---

| Skill | Triggers when user wants… | Output |
|---|---|---|
| **competitive-white-space** (this skill) | Competitive analysis, white space, messaging gap analysis, "how do we compare" — requires 3-5 competitors and produces an 8-9 section .docx focused on saturated messaging vs. open positioning territory | `.docx` competitive analysis |
| **company-recon** | Quick overview of a single company from a URL — what they do, who they sell to, how they're positioned | Company profile/recon |
| **client-strategy-doc** | Full strategic plan for a client engagement — covers the broader strategic foundation, not just competitive | Strategy document |
| **audience-targeting-report** | Prospect-facing slides on audience design (fit + timing layers) | Slide deck (Gamma prompts) |

## Decision rules

- **If the user provides one URL and wants a profile** → `company-recon` (not this skill).
- **If the user provides 3-5 competitors and wants comparative analysis** → this skill.
- **If the user has already run `company-recon` for the client and now says "now run the competitors"** → this skill, with the recon context in scope.
- **If the user wants the broader strategy (positioning, audience, channels, plan)** → `client-strategy-doc`. White space is one input to strategy, not the strategy itself.
- **If the user wants a deck for a prospect, not a working doc** → `audience-targeting-report`.

## How this skill behaves with vs. without prior recon

This skill works best when run AFTER `company-recon` has been completed for the client. The recon provides the client context (what they do, who they sell to, how they're positioned) that makes the white space analysis actionable.

If no client recon exists in the conversation:
- Sections 1-4 still produce normally (competitor research is independent of client context).
- Section 5 (UVP Direction) is reframed as "Positioning Opportunity" with market-level recommendations.
- Section 6 (Pain Points) is reframed as "Underserved Pain Points in Market."
- Section 7 (Targeting Priorities) is reframed as "Recommended Targeting Based on White Space."
