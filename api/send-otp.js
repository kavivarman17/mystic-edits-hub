import crypto from 'node:crypto';

const OTP_SECRET = process.env.OTP_SECRET || 'mystic-edits-gate-2028-otp-secret';

function signOtpToken({ email, phone, otp, expiresAt }) {
  const payload = `${email}|${phone}|${otp}|${expiresAt}`;
  const sig = crypto
    .createHmac('sha256', OTP_SECRET)
    .update(payload)
    .digest('hex');
  return Buffer.from(JSON.stringify({ email, phone, expiresAt, sig })).toString(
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
      subject: `Your MYSTIC EDITS Verification OTP: ${otp}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
          <h2 style="margin:0 0 8px;color:#0F172A;">MYSTIC EDITS — GATE 2028 ECE</h2>
          <p style="color:#475569;font-size:14px;">Hi ${name || 'Aspirant'},</p>
          <p style="color:#475569;font-size:14px;">Use this 6-digit OTP to verify your student account and unlock handwritten notes:</p>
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

async function sendSmsOtp(phone, otp) {
  const fast2SmsKey = process.env.FAST2SMS_API_KEY;
  if (fast2SmsKey) {
    const cleanDigits = phone.replace(/\D/g, '').slice(-10);
    const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        authorization: fast2SmsKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        route: 'q',
        message: `Your MYSTIC EDITS GATE 2028 ECE OTP is ${otp}. Valid for 10 mins.`,
        numbers: cleanDigits,
      }),
    });
    return { sent: res.ok, provider: 'fast2sms' };
  }

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (sid && token && from) {
    const formattedPhone = phone.startsWith('+')
      ? phone
      : `+91${phone.replace(/\D/g, '').slice(-10)}`;
    const params = new URLSearchParams({
      To: formattedPhone,
      From: from,
      Body: `Your MYSTIC EDITS GATE 2028 ECE OTP is ${otp}. Valid for 10 mins.`,
    });
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      }
    );
    return { sent: res.ok, provider: 'twilio' };
  }

  return { sent: false, reason: 'SMS provider not configured' };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const {
      name = '',
      email = '',
      phone = '',
      channel = 'email', // 'email' | 'sms'
    } = req.body || {};

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPhone = String(phone).trim();

    if (!cleanEmail || !cleanPhone) {
      return res
        .status(400)
        .json({ error: 'Mail ID and mobile number are required.' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    const token = signOtpToken({
      email: cleanEmail,
      phone: cleanPhone,
      otp,
      expiresAt,
    });

    if (channel === 'sms') {
      const smsResult = await sendSmsOtp(cleanPhone, otp);
      if (!smsResult.sent) {
        return res.status(503).json({
          error:
            'Mobile SMS OTP service is not configured yet. Please try Mail ID OTP or configure FAST2SMS_API_KEY / Twilio in Vercel.',
        });
      }
      return res.status(200).json({
        ok: true,
        token,
        channel: 'sms',
        smsSent: true,
        emailSent: false,
      });
    }

    // Default: Email OTP mode
    const emailResult = await sendEmailOtp(cleanEmail, name, otp);
    if (!emailResult.sent) {
      return res.status(503).json({
        error:
          'Mail ID OTP service is not configured yet. Please configure RESEND_API_KEY in Vercel Environment Variables.',
      });
    }

    return res.status(200).json({
      ok: true,
      token,
      channel: 'email',
      emailSent: true,
      smsSent: false,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to send OTP' });
  }
}
