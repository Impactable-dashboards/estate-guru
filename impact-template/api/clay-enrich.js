// POST { domain, company } -> queue a Clay enrichment for an account's decision-makers.
// Wired by the "Enrich" buttons in the Results / Pipeline sections (integrations.clay.enabled).
// Configure: set CLAY_WEBHOOK_URL in the Vercel project env to your Clay "Webhook" source URL.
// Until configured it returns {ok:false,error:"not_configured"} and the room shows a friendly toast.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  const url = process.env.CLAY_WEBHOOK_URL;
  if (!url) return res.status(200).json({ ok: false, error: 'not_configured' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain: body.domain, company: body.company, source: 'impact-room' }),
    });
    return res.status(200).json(r.ok ? { ok: true } : { ok: false, error: 'clay_' + r.status });
  } catch (e) {
    return res.status(200).json({ ok: false, error: 'exception' });
  }
};
