export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name = '', email = '', phone = '', category = 'Study Doubt', message = '' } =
      req.body || {};

    if (!name.trim() || !email.trim() || !message.trim()) {
      return res
        .status(400)
        .json({ error: 'Name, email, and message are required.' });
    }

    const ticketId = `ME-${Date.now().toString(36).toUpperCase()}`;
    const apiKey = process.env.RESEND_API_KEY;
    const supportEmail = process.env.SUPPORT_EMAIL || 'kavivarman84@gmail.com';
    const from =
      process.env.OTP_FROM_EMAIL || 'MYSTIC EDITS Support <onboarding@resend.dev>';

    let emailDelivered = false;

    if (apiKey) {
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [supportEmail],
          reply_to: email.trim(),
          subject: `[${ticketId}] ${category} from ${name.trim()}`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;max-width:520px;padding:20px;border:1px solid #e2e8f0;border-radius:12px;">
              <h3 style="margin:0 0 12px;color:#0F172A;">New Student Support Ticket (${ticketId})</h3>
              <p><strong>Category:</strong> ${category}</p>
              <p><strong>Name:</strong> ${name.trim()}</p>
              <p><strong>Email:</strong> ${email.trim()}</p>
              <p><strong>Mobile:</strong> ${phone.trim() || 'Not provided'}</p>
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:14px 0;" />
              <p style="white-space:pre-line;color:#334155;">${message.trim()}</p>
            </div>
          `,
        }),
      });
      emailDelivered = mailRes.ok;
    }

    return res.status(200).json({
      ok: true,
      ticketId,
      emailDelivered,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Support request failed' });
  }
}
