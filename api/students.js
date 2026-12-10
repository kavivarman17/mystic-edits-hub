import crypto from 'node:crypto';

const STUDENTS_KEY = 'mystic_edits_students_v1';

function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password)).digest('hex');
}

async function getStudentsFromRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const res = await fetch(`${url}/get/${STUDENTS_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return data?.result ? JSON.parse(data.result) : [];
}

async function saveStudentsToRedis(students) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;

  const res = await fetch(`${url}/set/${STUDENTS_KEY}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(JSON.stringify(students)),
  });
  return res.ok;
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const expectedAdminPin = process.env.ADMIN_PIN || '2028';
    const providedPin = req.headers['x-admin-pin'];
    if (providedPin !== expectedAdminPin) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const list = (await getStudentsFromRedis()) || [];
    const safeList = list.map(({ passwordHash, ...rest }) => rest);
    return res.status(200).json({ students: safeList });
  }

  if (req.method === 'POST') {
    try {
      const { action = 'signup', name = '', email = '', password = '' } = req.body || {};
      const cleanEmail = String(email).trim().toLowerCase();
      const cleanName = String(name).trim();
      const cleanPassword = String(password);

      if (!cleanEmail || cleanPassword.length < 8) {
        return res
          .status(400)
          .json({ error: 'Valid Mail ID and 8+ character password are required.' });
      }

      const passwordHash = hashPassword(cleanPassword);
      const students = await getStudentsFromRedis();

      if (action === 'login') {
        if (!students) {
          return res.status(200).json({ ok: true, cloudSynced: false });
        }
        const found = students.find((s) => s.email === cleanEmail);
        if (!found) {
          return res.status(404).json({ error: 'Account not found. Please Sign Up first.' });
        }
        if (found.passwordHash !== passwordHash) {
          return res.status(401).json({ error: 'Incorrect password.' });
        }
        return res.status(200).json({
          ok: true,
          cloudSynced: true,
          student: {
            id: found.id,
            name: found.name,
            email: found.email,
            joinedAt: found.joinedAt,
          },
        });
      }

      // Sign up / register
      const record = {
        id: `stu_${Buffer.from(cleanEmail).toString('base64url').slice(0, 12)}`,
        name: cleanName || 'Aspirant',
        email: cleanEmail,
        passwordHash,
        joinedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };

      if (students) {
        const idx = students.findIndex((s) => s.email === cleanEmail);
        if (idx >= 0) {
          students[idx] = { ...students[idx], ...record };
        } else {
          students.push(record);
        }
        await saveStudentsToRedis(students);
      }

      return res.status(200).json({
        ok: true,
        cloudSynced: Boolean(students),
        student: {
          id: record.id,
          name: record.name,
          email: record.email,
          joinedAt: record.joinedAt,
        },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to save student' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
