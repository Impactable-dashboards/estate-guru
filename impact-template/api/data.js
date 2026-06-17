// GET -> live data overlay. Activated when room.config.json sets data.mode:"live": the shell fetches
// this and overlays any returned keys (accounts, insights, segments, ...) on top of the static /data/*.json.
// Configure: LIVE_DATA_URL (a JSON endpoint returning the same data contract shapes), and optionally
// LIVE_DATA_TOKEN (sent as a Bearer token). Returns {} (empty overlay) until configured, so the room
// simply keeps reading the static files.
module.exports = async (req, res) => {
  const url = process.env.LIVE_DATA_URL;
  if (!url) return res.status(200).json({});
  try {
    const headers = process.env.LIVE_DATA_TOKEN ? { Authorization: 'Bearer ' + process.env.LIVE_DATA_TOKEN } : {};
    const r = await fetch(url, { headers });
    if (!r.ok) return res.status(200).json({});
    return res.status(200).json(await r.json());
  } catch (e) {
    return res.status(200).json({});
  }
};
