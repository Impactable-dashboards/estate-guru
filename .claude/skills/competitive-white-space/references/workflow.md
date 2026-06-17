# Workflow — competitive-white-space

Read this when running the skill end-to-end. Four steps. Run web fetches and searches in parallel across competitors wherever possible.

---

## Step 1: Identify Competitors (skip if URLs provided)

If URLs are provided, skip to Step 2.

Otherwise, run searches:
- `[client company] competitors`
- `[client company] vs`
- `[client company] alternatives`
- `best [category/industry] tools OR services OR agencies`

Select 3-5 competitors based on:
- **Direct ICP overlap** (same buyer, same problem)
- **Market proximity** (same category, similar positioning)
- **Relevance to the client's competitive reality** (not aspirational comparisons with 100x larger companies)

Aim for 3-5. More than 5 dilutes the analysis. Fewer than 3 limits pattern detection.

---

## Step 2: Research Each Competitor

For EACH competitor, fetch and search.

**Website fetches (parallel across competitors):**
- Homepage
- About / Company page
- Products or Services page
- Pricing page (if public)
- Case studies or Customers page

**Web searches (parallel):**
- `[competitor name] G2 reviews` — market perception, strengths/weaknesses
- `[competitor name] funding employees revenue` — scale signals
- `[competitor name] competitors` — how THEY position against others

**Extract for each competitor:**
- How they describe themselves (exact positioning language from homepage H1/hero)
- Primary sales hook / CTA
- Claimed differentiators (USPs)
- Target audience signals (firmographics, verticals, company size)
- Core services or products offered
- Pricing structure (if visible)
- Proof assets (case studies, logos, testimonials, awards, review scores)
- Visible limitations or gaps
- Support/service model signals

---

## Step 3: Synthesize the Analysis

With all competitor data collected plus client context from the conversation, produce the analysis across all document sections (see `references/document-specification.md`). This is where the strategic thinking happens.

**The Evaluation Lens — apply throughout:**
- **Positioning vs. Execution:** Do they deliver what they claim? Is the positioning backed by proof or just words?
- **Tech vs. Services:** Do they have proprietary technology/data or are they execution-only?
- **Audience Fit:** Where does their ICP actually align vs. where they claim to play?
- **Support Depth:** Strategic partner or execution vendor? Consultative or transactional?
- **Signal Blindness:** Do they act on buying signals or just channel metrics?
- **Entanglement:** How hard are they to replace? What creates lock-in?

The Messaging Saturation Map (Section 3) and White Space Analysis (Section 4) are the highest-value output. Spend the most analytical effort there.

---

## Step 4: Generate the .docx Document

Read the docx skill at `/mnt/skills/public/docx/SKILL.md` for technical implementation details. Use `docx-js` (npm) to create the document.

Install docx if needed:
```bash
npm install -g docx
```

Follow the technical rules in `references/docx-implementation.md`.

After creating the file, validate:
```bash
python /mnt/skills/public/docx/scripts/office/validate.py output.docx
```

Save to `/mnt/user-data/outputs/[ClientName]_Competitive_White_Space.docx` and present to the user.

After generating, provide a brief 2-3 sentence summary in chat highlighting the top white space finding, then present the file. Do not reproduce the full document in chat.
