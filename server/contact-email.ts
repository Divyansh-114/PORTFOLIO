import { profile } from '../src/data/profile.js'
import type { ContactInput } from '../src/lib/contact-schema.js'

const istFormat = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'long', timeStyle: 'medium', timeZone: 'Asia/Kolkata', hour12: true,
})

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function contactEmail({ name, email, subject, message }: ContactInput, receivedAt: number) {
  const date = istFormat.format(receivedAt) + ' IST'
  const source = profile.siteUrl
  const details = [['Sender', name], ['Email', email], ['Subject', subject], ['Submitted', date], ['Source', source]]
  const rows = details.map(([label, value]) =>
    `<tr><th scope="row" align="left" style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#475569">${label}</th>
    <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`,
  ).join('')
  const messageHtml = escapeHtml(message).replace(/\r\n?|\n/g, '<br>')

  return {
    subject: `[Portfolio Contact] ${subject} – ${name}`,
    text: details.map(([label, value]) => `${label}: ${value}`).join('\n') + '\n\nMessage\n' + message,
    html: `<!doctype html>
      <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
      <body style="margin:0;background:#f1f5f9;padding:20px;color:#0f172a;font:16px/1.6 Arial,sans-serif">
        <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px">
          <div style="padding:20px 24px;background:#102449;color:#fff;border-radius:11px 11px 0 0">
            <h1 style="font-size:22px;margin:0">New portfolio message</h1>
          </div>
          <div style="padding:20px 24px">
            <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
            <h2 style="font-size:18px;margin:24px 0 8px">Message</h2>
            <div style="overflow-wrap:anywhere">${messageHtml}</div>
          </div>
        </div>
      </body></html>`,
  }
}
