// POST { question, history } -> "Ask the data" assistant. Answers ONLY from this room's /data/*.json,
// grounded so it can't invent numbers/names/attribution. Activated when room.config.json sets ask.enabled.
// Configure: ANTHROPIC_API_KEY (required); ANTHROPIC_MODEL (optional, default claude-haiku-4-5 — fast/cheap
// and right for a lightweight room Q&A; bump to claude-sonnet-4-6 / claude-opus-4-8 for deeper answers).
// NOTE: the function reads the deployed /data/*.json for grounding; ensure those files ship with the
// deployment (they sit at the project root next to /api). Returns {error} until ANTHROPIC_API_KEY is set.
const fs = require('fs');
const path = require('path');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(200).json({ error: "Ask isn't wired to this room yet — add ANTHROPIC_API_KEY in the Vercel project env to activate." });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const question = String(body.question || '').slice(0, 2000);
    if (!question.trim()) return res.status(200).json({ error: 'Empty question.' });
    const history = (Array.isArray(body.history) ? body.history : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && m.content)
      .slice(-10)
      .map(m => ({ role: m.role, content: String(m.content).slice(0, 4000) }));

    // ground the assistant in the room's data
    let context = '';
    try {
      const dir = path.join(process.cwd(), 'data');
      for (const f of fs.readdirSync(dir)) {
        if (f.endsWith('.json')) context += '\n\n### ' + f + '\n' + fs.readFileSync(path.join(dir, f), 'utf8');
      }
    } catch (e) { /* no data dir bundled -> assistant will say it lacks data */ }
    context = context.slice(0, 120000);

    const system =
      "You are the data assistant embedded in this client's Impactable intelligence room. Answer ONLY from " +
      "the room data below. If the data doesn't support an answer, say so plainly — never invent numbers, " +
      "company names, contacts, or attribution. Be concise and specific; cite the figure and its source. " +
      "Exposure is not attribution. Use the client's name, never \"the client\".\n\nROOM DATA:\n" + context;

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5',
        max_tokens: 1024,
        system,
        messages: [...history, { role: 'user', content: question }],
      }),
    });
    const data = await r.json();
    if (!r.ok) return res.status(200).json({ error: 'Assistant error (' + r.status + ').' });
    if (data.stop_reason === 'refusal') return res.status(200).json({ error: 'The assistant declined to answer that.' });
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
    return res.status(200).json({
      answer: text || '(no answer)',
      history: [...history, { role: 'user', content: question }, { role: 'assistant', content: text }],
    });
  } catch (e) {
    return res.status(200).json({ error: 'Connection error. Try again.' });
  }
};
