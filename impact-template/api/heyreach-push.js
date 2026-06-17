// POST { prospects: [{ name, company, slug, linkedin }] } -> queue LinkedIn connection requests via HeyReach.
// Wired by the "+ connect" buttons in the Intent section (integrations.heyreach.enabled).
// Configure BOTH: HEYREACH_API_KEY and HEYREACH_API_URL (your HeyReach "add leads to campaign"
// endpoint). We don't hardcode the endpoint so this never posts to a guessed URL — set it explicitly.
// Until both are set it returns {ok:false,error:"not_configured"} and the room shows a friendly toast.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  const key = process.env.HEYREACH_API_KEY;
  const apiUrl = process.env.HEYREACH_API_URL;
  if (!key || !apiUrl) return res.status(200).json({ ok: false, error: 'not_configured' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const prospects = Array.isArray(body.prospects) ? body.prospects : [];
    if (!prospects.length) return res.status(200).json({ ok: false, error: 'no_prospects' });
    const r = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-KEY': key },
      body: JSON.stringify({ campaignId: process.env.HEYREACH_CAMPAIGN_ID || null, leads: prospects }),
    });
    return res.status(200).json(r.ok ? { ok: true, queued: prospects.length } : { ok: false, error: 'heyreach_' + r.status });
  } catch (e) {
    return res.status(200).json({ ok: false, error: 'exception' });
  }
};
