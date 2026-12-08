// Sends email through the Resend API. If RESEND_API_KEY is empty (development),
// the email is printed to the terminal instead of being sent.
type Mail = { to: string; subject: string; html: string; replyTo?: string };

export async function sendEmail({ to, subject, html, replyTo }: Mail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'Danksradar <no-reply@danksradar.com>';

  if (!key) {
    console.info(`[email skipped: no RESEND_API_KEY] to=${to} subject="${subject}"`);
    return;
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, html, reply_to: replyTo }),
  });
  if (!res.ok) console.error('Email failed', res.status, await res.text());
}

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Table of the submitted fields, for the sales alert email */
export function fieldsTable(fields: Record<string, unknown>): string {
  const rows = Object.entries(fields)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#241446"><b>${esc(k)}</b></td><td>${esc(Array.isArray(v) ? v.join(', ') : v)}</td></tr>`
    )
    .join('');
  return `<table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`;
}

const NEXT_STEPS: Record<string, string> = {
  'demo request':
    'One of our specialists will call you to agree a convenient time, then tailor the demo to your vehicles and the results you want.',
  'quote request':
    'We will confirm the details with you and send a clear quote, including installation and support options.',
  message: 'We will read your message carefully and reply by phone or email with the help you need.',
};

/** Branded "we received it" email sent to the person who filled in a form */
export function confirmationHtml(name: string, what: string): string {
  const first = esc(String(name ?? '').trim().split(/\s+/)[0] || 'there');
  const contact = esc(process.env.SALES_EMAIL || 'info@dankslite.com');
  const phone = '+233 54 077 0102';
  const next = NEXT_STEPS[what] ?? NEXT_STEPS.message;
  return `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f3eeff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3eeff;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#241446">
  <tr><td style="background:#241446;padding:22px 28px">
    <span style="font-size:22px;font-weight:bold;color:#ffffff;letter-spacing:.3px">Danksradar</span>
    <span style="display:block;margin-top:4px;font-size:12px;color:#c9b8f5">Fleet tracking and telematics</span>
  </td></tr>
  <tr><td style="height:4px;background:#f2711c;line-height:4px;font-size:0">&nbsp;</td></tr>
  <tr><td style="padding:28px 28px 8px">
    <p style="margin:0 0 16px;font-size:18px;font-weight:bold">Hi ${first},</p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6">Thank you for contacting Danksradar. We have received your ${esc(what)}, and a member of our team will get back to you <b>within one working day</b>.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3eeff;border-left:4px solid #8a3ff0;border-radius:8px;margin:8px 0 20px">
      <tr><td style="padding:14px 16px;font-size:14px;line-height:1.6">
        <b style="color:#8a3ff0">What happens next</b><br/>${next}
      </td></tr>
    </table>
    <p style="margin:0 0 8px;font-size:15px;line-height:1.6"><b>Need us sooner?</b> Call or WhatsApp us on <a href="tel:+233540770102" style="color:#8a3ff0;text-decoration:none">${phone}</a>, or simply reply to this email.</p>
    <p style="margin:20px 0 0;font-size:15px;line-height:1.6">Kind regards,<br/><b>The Danksradar Team</b></p>
  </td></tr>
  <tr><td style="padding:20px 28px 24px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e8e2f5">
      <tr><td style="padding-top:16px;font-size:12px;line-height:1.6;color:#6b5f86">
        <b style="color:#241446">Danksradar Limited</b>, a subsidiary of Dankslite Limited<br/>
        Council Quarters, adjacent BBC, Obuasi, Ghana<br/>
        ${phone} &middot; <a href="mailto:${contact}" style="color:#8a3ff0;text-decoration:none">${contact}</a> &middot; <a href="https://danksradar.com" style="color:#8a3ff0;text-decoration:none">danksradar.com</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`;
}
