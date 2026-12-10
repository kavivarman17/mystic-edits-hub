import crypto from 'node:crypto';

const OTP_SECRET = process.env.OTP_SECRET || 'mystic-edits-gate-2028-otp-secret';

function signOtpToken({ email, otp, expiresAt }) {
  const payload = `${email}|${otp}|${expiresAt}`;
  const sig = crypto
    .createHmac('sha256', OTP_SECRET)
    .update(payload)
    .digest('hex');
  return Buffer.from(JSON.stringify({ email, expiresAt, sig })).toString(
    'base64url'
  );
}

async function sendEmailOtp(email, name, otp) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { sent: false, reason: 'RESEND_API_KEY not configured' };

  const from =
    process.env.OTP_FROM_EMAIL || 'MYSTIC EDITS <onboarding@resend.dev>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: `Your MYSTIC EDITS Mail OTP: ${otp}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
          <h2 style="margin:0 0 8px;color:#0F172A;">MYSTIC EDITS — GATE 2028 ECE</h2>
          <p style="color:#475569;font-size:14px;">Hi ${name || 'Aspirant'},</p>
          <p style="color:#475569;font-size:14px;">Use this 6-digit OTP to verify your Mail ID and create your student account:</p>
          <div style="margin:20px 0;padding:14px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;text-align:center;font-size:26px;font-weight:700;letter-spacing:6px;color:#1D4ED8;">
            ${otp}
          </div>
          <p style="color:#64748B;font-size:12px;">Valid for 10 minutes. Do not share this code with anyone.</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return { sent: false, reason: errText };
  }
  return { sent: true };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name = '', email = '' } = req.body || {};
    const cleanEmail = String(email).trim().toLowerCase();

    if (!cleanEmail) {
      return res.status(400).json({ error: 'Mail ID is required.' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const token = signOtpToken({
      email: cleanEmail,
      otp,
      expiresAt,
    });

    const emailResult = await sendEmailOtp(cleanEmail, name, otp);
    if (!emailResult.sent) {
      return res.status(503).json({
        error:
          'Mail ID OTP service could not send right now. Please verify RESEND_API_KEY in Vercel.',
      });
    }

    return res.status(200).json({
      ok: true,
      token,
      emailSent: true,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to send OTP' });
  }
}
