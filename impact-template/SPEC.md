# Impact Report Room — Build Spec (config/data SPA)

The Impact Report Room is our client-facing impact deliverable. As of the v2 re-architecture it is a
**config/data-driven single-page app**, not a set of hand-built pages: one never-edited renderer composes
the room at runtime from a config file and a folder of data contracts. **A room is a data diff, not a
page build** — which is what keeps every room consistent, on-IA, and free of the drift / sprawl /
number-churn that hand-building caused on the first two rooms.

## Architecture — three layers, never blur them

| File | Role | Edit per client? |
|---|---|---|
| `index.html` | Static skeleton: gate, header, room nav, `#main`, footer, Ask panel. | No |
| `shell.js` | The renderer — loads config + data, composes modules presence-driven, drives nav / gate / charts / integrations. | **Never** |
| `shell.css` | The design system (asphalt · Archivo Black · Inter · JetBrains Mono + the component vocabulary). | **Never** |
| `room.config.json` | Identity, access (SHA-256 gate), `modules.order` + labels, Strategy-hub doc cards, hero, meta. | **Yes — this + data is the whole job** |
| `data/*.json` | Per-module data contracts. **A module renders iff its data file is present.** | **Yes** |
| `schemas/*.example.json` | Contract references for feeds not always present (`google`, `trends`). | No |
| `api/` | Serverless stubs for `data.mode:"live"` + activation (Clay / HeyReach / Ask). Absent ⇒ graceful "not wired yet" toast. | Optional |

**The rule: never edit the renderer.** All variation lives in `room.config.json` + `data/*.json`. If the
config and what renders disagree, that is a bug — **config is the single source of truth** (accent,
password, and the section list all come from it; no per-page hardcoding).

## Building a room = two files, no pages
1. **Set `room.config.json`** — client name/accent, gate (`access.password_sha256` = SHA-256 of the
   password), `modules.order` + `labels`, the Strategy-hub `documents` cards, the `hero` thesis,
   `meta.updated_label`.
2. **Drop `data/*.json`** — one file per module, emitted by the diagnostic skills (pipeline Gate 3) in the
   contract shapes below. Presence drives the room: a file present → its section appears, ordered by
   `modules.order`, minus `modules.hidden`.
3. That's it. The shell composes the nav, the Command Center, the charts, the activation buttons. No
   hand-built HTML, so nothing drifts.

`data.mode:"files"` reads the static JSON (the quarterly artifact). Flip to `"live"` and the shell overlays
`/api/data` on the **same contracts** — the Phase-3 live-dashboard tier, with zero shell changes.

## IA → modules → data files (the locked impact IA)

| # | Section (nav label) | Module key | Data file | Renders |
|---|---|---|---|---|
| 01 | Summary | `overview` | hero (config) · KPIs (`linkedin`) · `insights` | hero thesis · KPI tiles · **Command Center** (top-6 by severity) · explore cards |
| 02 | Results | `accounts` | `accounts.json` | reached/engaged/ICP/CRM stats · account leaderboard (Clay enrich) · influencer-reach (kept separate) · CRM-matched pipeline |
| 03 | Intent | `prospects` | `prospects.json` | named site-researchers · LinkedIn / HeyReach connect · per-person intent |
| 04 | Pipeline | `pipeline` | `pipeline.json` | stream convergence · attribution tiers (signal→sourced; **exposure ≠ attribution**) · named buyers to activate |
| 05 | Insights | `segments` | `segments.json` | buyer/influencer/reach mix · by-industry / size / geo charts · findings |
| 06 | Next 90 Days | `next90` | `next90.json` | plays · priority actions (insight grammar) · projected impact · channel expansion |
| 07 | Strategy | `documents` | cards in `room.config.json` | the foundation deliverables as a hub of doc cards |
| 08 | Sources | `sources` | `sources.json` | what powers the room · freshness · LIVE/LAUNCHING/NOT status · honesty note |

Channel detail (`linkedin` / `google`) is a presence-driven module **hidden from nav by default**
(`modules.hidden:["linkedin"]`); its KPIs still feed the Summary. `diagnostics` embeds full interactive
dashboards as iframe tabs when `modules.diagnostics[]` is set. To enforce the locked IA, the shell only
renders keys that have a registered module **and** are in `modules.order` (plus any unhidden extras).

## The insight grammar (the spine)
`data/insights.json` is THE grammar. Every finding: `{ verdict, severity, module, title, evidence, action,
owner }` — `verdict ∈ SCALE|REFINE|PAUSE|WATCH|BUILD`, `severity` 1–3, **evidence is a number, not an
adjective**. The Summary Command Center = the top-6 findings by severity; each module also shows its own
(`i.module === <key>`). Banned client-facing words (author-time lint): waste, leak, junk, dead, cut,
bleed, kill, off-ICP (use "off-profile"); render "Cut" as "Pause."

## Data contracts (the shape the skills emit; the `data/*.json` examples are canonical)
- **`icp.json`** — the ICP lens, loaded first; the one file every classification computes through.
- **`linkedin.json`** — `{ kpis:[{label,value,sub,tone}], custom_metrics:[…], funnel:{TOF:{spend,clicks,desc},…}, campaigns:[{name,objective,format,stage,spend,impressions,clicks,ctr,conv?,freq_30d?,pen_30d?…}], audiences:[{name,kind(warm|cold|idle),size,saturation,freq_30d,freq_90d,note}], note }`. Drives Summary KPIs (+ hidden channel detail).
- **`accounts.json`** — `{ summary:{reached,engaged_clicked,core_icp_engaged,crm_matched}, accounts:[{name,tier,industry,size,hq,impressions,clicks,domain}], enriched_contacts:{<domain>:[{name,title,linkedin}]}, influencer_reach:[{name,industry,impressions,clicks}], pipeline:[{stage,company,industry,size,hq,note,domain,contacts:[{name,title,linkedin}]}] }`.
- **`prospects.json`** — `{ note, prospects:[{name,title,company,icp(hot|warm|watch),visits,last,linkedin,slug}] }`.
- **`pipeline.json`** — `{ lead, streams:[{label,sub,value}], attribution:[{tier,value,display,color}], buyers:[{company,industry,size,signal,people:[{name,title,linkedin}]}] }`.
- **`segments.json`** — `{ lens_note, total, buckets:[{label,count,color}], by_industry:{labels,values,roles}, by_size:{labels,values}, by_geo:{labels,values}, read_note }`.
- **`next90.json`** — `{ lead, plays:[{tag,title,desc}], actions:[<insight-grammar>], projected:[{label,value,sub}], keywords:[…] }`.
- **`insights.json`** — `{ insights:[<insight-grammar>] }`.
- **`sources.json`** — `{ sources:[{source,feeds,freshness,status(LIVE|LAUNCHING|NOT)}], honesty_note }`.
- **`trends.json`** (optional, see `schemas/trends.example.json`) — `{ series:{<key>:{label,points:[{d,v}]}} }`; drives trend line charts (esp. in live mode).

## Integrations / activation
`integrations.clay.enabled` / `heyreach.enabled` gate the Enrich / Connect buttons. The shell POSTs to
`/api/clay-enrich` and `/api/heyreach-push`; if the function is absent or returns `not_configured`, the
room shows a plain-language toast and keeps working — **it never breaks, it just hasn't been wired yet.**
No fabricated contact details: people carry LinkedIn URLs or verified emails only.

## Gate + deploy
- **Gate:** client-side SHA-256 of the password (`access.password_sha256`) + sessionStorage remember-me.
  Generate the hash from the chosen password (`echo -n 'password' | shasum -a 256`); never store plaintext.
- **Deploy:** Vercel project per client repo, **Production Branch = deploy branch**, **Deployment
  Protection public** (the room's own gate is the lock — Vercel SSO would 401-wall the client), deploy via
  `git push`. See CLAUDE.md → Deploy.

## How the pipeline feeds this
`client-room-pipeline` Gate 3 diagnostics emit their outputs **as `data/*.json` in the contract shapes
above** — not hand-built HTML. So "render the real outputs, don't relocate" is automatic: the skill output
*is* the room's data, and the shell composes it. Gate 5 ("build the room") becomes: instantiate this kit
(copy the shell + set `room.config.json` + drop the data files). Nothing is authored by hand.

## Deck parity (15-slide readout → sections)
A companion 15-slide deck maps onto the room so a live readout and the room tell the same story in order:

| Slides | Room section |
|--------|--------------|
| 1–4 Cover · exec scorecard · spend→buyer funnel · vs-benchmark | 01 Summary |
| 5–8 Account funnel · conversions by seniority · scored leaderboard · delivery mix + runway | 02 Results |
| 9 Website intent + dual-signal | 03 Intent / 04 Pipeline |
| 10 Named buyers to activate | 04 Pipeline |
| 11–12 Segment intelligence + verdicts · personas + efficiency matrix | 05 Insights |
| 13–14 The play + priority actions · channel expansion + projected impact | 06 Next 90 Days |
| 15 Sources, methodology & confidence | 08 Sources |
