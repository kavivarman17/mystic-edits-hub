import crypto from 'node:crypto';

const OTP_SECRET = process.env.OTP_SECRET || 'mystic-edits-gate-2028-otp-secret';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { token, otp } = req.body || {};
    if (!token || !otp) {
      return res.status(400).json({ error: 'Token and OTP are required.' });
    }

    const decoded = JSON.parse(Buffer.from(token, 'base64url').toString('utf8'));
    const { email, phone, expiresAt, sig } = decoded;

    if (!expiresAt || Date.now() > expiresAt) {
      return res.status(400).json({ error: 'OTP expired. Please request a new one.' });
    }

    const payload = `${email}|${phone}|${String(otp).trim()}|${expiresAt}`;
    const expectedSig = crypto
      .createHmac('sha256', OTP_SECRET)
      .update(payload)
      .digest('hex');

    if (sig !== expectedSig) {
      return res.status(400).json({ error: 'Invalid OTP. Please check and try again.' });
    }

    return res.status(200).json({ verified: true, email, phone });
  } catch {
    return res.status(400).json({ error: 'Invalid verification session.' });
  }
}
