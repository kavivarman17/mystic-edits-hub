const REDIS_KEY = 'mystic_edits_notes_v1';

async function redisFetch(command, ...args) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const res = await fetch(`${url}/${command}/${args.map(encodeURIComponent).join('/')}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Redis error: ${res.status}`);
  return res.json();
}

export default async function handler(req, res) {
  const hasRedis =
    Boolean(process.env.UPSTASH_REDIS_REST_URL) &&
    Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

  if (req.method === 'GET') {
    if (!hasRedis) {
      return res.status(200).json({ synced: false, notes: null });
    }
    try {
      const data = await redisFetch('get', REDIS_KEY);
      const notes = data?.result ? JSON.parse(data.result) : null;
      return res.status(200).json({ synced: true, notes });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    const expectedAdminPin = process.env.ADMIN_PIN || '2028';
    const providedPin = req.headers['x-admin-pin'];

    if (providedPin !== expectedAdminPin) {
      return res.status(401).json({ error: 'Unauthorized: Single-Admin access only.' });
    }

    const { action, notes } = req.body || {};

    if (action === 'verify') {
      return res.status(200).json({ authorized: true, synced: hasRedis });
    }

    if (!hasRedis) {
      return res.status(200).json({
        synced: false,
        message: 'Saved locally (connect UPSTASH_REDIS_REST_URL for global sync).',
      });
    }

    try {
      const url = process.env.UPSTASH_REDIS_REST_URL;
      const token = process.env.UPSTASH_REDIS_REST_TOKEN;
      const saveRes = await fetch(`${url}/set/${REDIS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(JSON.stringify(notes || [])),
      });
      if (!saveRes.ok) {
        throw new Error(`Failed to save notes (${saveRes.status})`);
      }
      return res.status(200).json({ synced: true });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
