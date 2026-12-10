import { createHmac } from 'node:crypto'
import { profile } from '../src/data/profile.js'
import { contactSchema } from '../src/lib/contact-schema.js'
import { allow, json, readJson, upstream, type Handler } from '../server/http.js'

const windowSeconds = 60 * 60
const limitScript = [
  'local ip = tonumber(redis.call("GET", KEYS[1]) or "0")',
  'local total = tonumber(redis.call("GET", KEYS[2]) or "0")',
  'if ip >= 4 or total >= 35 then return 0 end',
  'if redis.call("INCR", KEYS[1]) == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]) end',
  'if redis.call("INCR", KEYS[2]) == 1 then redis.call("EXPIRE", KEYS[2], ARGV[1]) end',
  'return 1',
].join('\n')

async function rateLimit(redisUrl: string, token: string, ip: string) {
  const url = new URL(redisUrl)
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Invalid rate limiter configuration')
  const key = createHmac('sha256', token).update(ip).digest('hex')
  const response = await upstream(url.href, {
    method: 'POST', redirect: 'error',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', limitScript, '2', 'ds-contact:{rate}:' + key, 'ds-contact:{rate}:all', String(windowSeconds)]),
  })
  if (!response.ok) throw new Error('Rate limiter unavailable')
  const { result } = await response.json() as { result?: number }
  if (result !== 0 && result !== 1) throw new Error('Rate limiter unavailable')
  return result === 1
}

const handler: Handler = async (request, response) => {
  if (!allow(request, response, 'GET', 'POST')) return
  const { RESEND_API_KEY: key, CONTACT_FROM: from, UPSTASH_REDIS_REST_URL: redisUrl, UPSTASH_REDIS_REST_TOKEN: token } = process.env
  if (request.method === 'GET') return json(response, 200, { enabled: Boolean(key && from && redisUrl && token) })
  if (!key || !from || !redisUrl || !token) {
    return json(response, 503, { error: 'Email delivery requires configuration. Please email me directly.' })
  }
  const origin = request.headers.origin
  if (origin) {
    try {
      const expected = process.env.CONTACT_ALLOWED_ORIGIN || ((process.env.VERCEL ? 'https://' : 'http://') + request.headers.host)
      if (new URL(origin).origin !== new URL(expected).origin) throw new Error('Unexpected origin')
    } catch {
      return json(response, 403, { error: 'Request origin is not allowed.' })
    }
  }
  if (request.headers['sec-fetch-site'] === 'cross-site') return json(response, 403, { error: 'Request origin is not allowed.' })
  if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
    return json(response, 415, { error: 'Expected an application/json request.' })
  }
  let input: unknown
  try {
    input = await readJson(request, 16_384)
  } catch {
    return json(response, 400, { error: 'The request was invalid or too large.' })
  }
  const result = contactSchema.safeParse(input)
  if (!result.success || result.data.companyWebsite) return json(response, 422, { error: 'Check the form fields and try again.' })
  const { name, email, subject, message } = result.data
  const forwarded = process.env.VERCEL ? request.headers['x-vercel-forwarded-for'] : undefined
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : undefined) || request.socket.remoteAddress || 'unknown'

  try {
    if (!await rateLimit(redisUrl, token, ip)) {
      response.setHeader('Retry-After', String(windowSeconds))
      return json(response, 429, { error: 'The message limit was reached. Try again later or email me directly.' })
    }
    const delivery = await upstream('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [profile.email], reply_to: email,
        subject: 'Portfolio inquiry: ' + subject,
        text: 'From ' + name + ' <' + email + '>\n\n' + message,
      }),
    })
    if (delivery.ok) {
      const data = await delivery.json() as { id?: string }
      if (typeof data.id === 'string' && data.id) return json(response, 200, { sent: true })
    }
  } catch {
    // Rate limiter or email service failure. No visitor data is logged.
  }
  return json(response, 502, { error: 'Delivery could not be confirmed. You can email me directly.' })
}
export default handler
