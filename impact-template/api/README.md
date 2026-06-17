# `api/` — optional serverless functions (Vercel)

The room works fully **without** these — it reads the static `data/*.json` and degrades gracefully:
each function returns `not_configured` (or an empty overlay) until its env vars are set, and the shell
shows a plain-language toast instead of breaking. Wire a function only to light up its feature.

These are standard Vercel Node serverless functions (CommonJS, Node 18+ global `fetch`). On deploy,
files under `/api` become `POST /api/<name>` (or `GET` for `data`).

| File | Route | Activated by | Env vars |
|---|---|---|---|
| `clay-enrich.js` | `POST /api/clay-enrich` | `integrations.clay.enabled` + the **Enrich** buttons | `CLAY_WEBHOOK_URL` (your Clay Webhook source URL) |
| `heyreach-push.js` | `POST /api/heyreach-push` | `integrations.heyreach.enabled` + the **+ connect** buttons | `HEYREACH_API_KEY`, `HEYREACH_API_URL` (your "add leads to campaign" endpoint), optional `HEYREACH_CAMPAIGN_ID` |
| `data.js` | `GET /api/data` | `data.mode: "live"` in `room.config.json` | `LIVE_DATA_URL` (returns the same data contract shapes), optional `LIVE_DATA_TOKEN` |
| `ask.js` | `POST /api/ask` | `ask.enabled` in `room.config.json` | `ANTHROPIC_API_KEY`, optional `ANTHROPIC_MODEL` (default `claude-haiku-4-5`) |

## Notes
- **`data.mode: "live"`** turns a static quarterly room into a live dashboard with zero shell changes —
  the shell overlays whatever keys `GET /api/data` returns on top of the static files (same contracts).
- **`ask.js`** grounds Claude in the deployed `data/*.json` and is instructed to answer only from it
  (no invented numbers/names/attribution). It reads those files from the deployment root — make sure
  `data/` ships alongside `api/` (it does in this kit). Set `ANTHROPIC_MODEL` to `claude-sonnet-4-6` or
  `claude-opus-4-8` for deeper answers at higher cost.
- **No fabricated contacts.** `clay-enrich` / `heyreach-push` only ever act on real enrichment/activation
  systems you configure; they never synthesize emails.
- Set env vars in the Vercel project (Settings → Environment Variables), then redeploy.
