import nodemailer from "nodemailer";

/**
 * Outgoing email over SMTP (a Gmail account with an App Password works out of the box).
 *  SMTP_USER   e.g. yourname@gmail.com
 *  SMTP_PASS   the 16-letter Google App Password (not the normal Gmail password)
 *  SMTP_HOST   optional, default smtp.gmail.com (port 465, SSL)
 *  SMTP_PORT   optional
 *  MAIL_FROM   optional display sender, default "The Hind Guru Academy <SMTP_USER>"
 */

export function mailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transport: nodemailer.Transporter | null = null;

function getTransport() {
  if (transport) return transport;
  const port = Number(process.env.SMTP_PORT || 465);
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transport;
}

export async function sendMail(opts: { to: string | string[]; subject: string; text: string; html: string; replyTo?: string }) {
  if (!mailConfigured()) return false;
  const from = process.env.MAIL_FROM || `The Hind Guru Academy <${process.env.SMTP_USER}>`;
  await getTransport().sendMail({ from, ...opts });
  return true;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** "A student asked you something on Guru Connect" email for a teacher (and the admin copy). */
export function newQuestionEmail(p: { teacherName: string; studentName: string; text: string; inboxUrl: string }) {
  const subject = `New question from ${p.studentName} on Guru Connect`;
  const text = `Hello ${p.teacherName},

${p.studentName} sent you a question on Guru Connect:

"${p.text}"

Reply here: ${p.inboxUrl}

— The Hind Guru Academy`;
  const html = `<!doctype html><html><body style="margin:0;background:#F3F6F4;font-family:Arial,Helvetica,sans-serif;color:#01202B">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0">
<tr><td style="background:#1E7330;background:linear-gradient(120deg,#2E9E44,#01202B);padding:22px 24px;color:#fff">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#FFD447;font-weight:bold">Guru Connect</div>
<div style="font-size:20px;font-weight:bold;margin-top:6px">New question from ${escapeHtml(p.studentName)}</div>
</td></tr>
<tr><td style="padding:24px">
<p style="margin:0 0 14px;font-size:15px">Hello ${escapeHtml(p.teacherName)},</p>
<p style="margin:0 0 10px;font-size:14px;color:#475569">${escapeHtml(p.studentName)} wrote:</p>
<div style="background:#ECF8EE;border-left:4px solid #2E9E44;border-radius:8px;padding:14px 16px;font-size:15px;line-height:1.5;white-space:pre-wrap">${escapeHtml(p.text)}</div>
<p style="margin:22px 0 0"><a href="${escapeHtml(p.inboxUrl)}" style="display:inline-block;background:#2E9E44;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px;font-size:14px">Open inbox &amp; reply</a></p>
<p style="margin:22px 0 0;font-size:12px;color:#94a3b8">You get this email because you have a teacher login at The Hind Guru Academy. Reply from the inbox — replies to this email do not reach the student.</p>
</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}
