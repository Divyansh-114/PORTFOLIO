import { createHmac } from 'node:crypto'
import { profile } from '../src/data/profile.js'
import { contactSchema, type ContactInput } from '../src/lib/contact-schema.js'
import { contactEmail } from '../server/contact-email.js'
import { allow, json, readJson, upstream, type Handler } from '../server/http.js'

const hourSeconds = 60 * 60
const duplicateSeconds = 24 * hourSeconds
const submitError = 'Something went wrong. Please try again or email me directly.'
const contactPrefix = 'ds-contact:{rate}:'

type SubmissionReservation = { retryAfter: number } | { receivedAt: number; idempotencyKey: string }

const reserveScript = `
local ip = tonumber(redis.call('GET', KEYS[1]) or '0')
local total = tonumber(redis.call('GET', KEYS[2]) or '0')
if ip >= 4 or total >= 35 then
  local ipTTL = ip >= 4 and redis.call('TTL', KEYS[1]) or 0
  local totalTTL = total >= 35 and redis.call('TTL', KEYS[2]) or 0
  return {math.max(1, ipTTL, totalTTL), 0}
end
if redis.call('INCR', KEYS[1]) == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
if redis.call('INCR', KEYS[2]) == 1 then redis.call('EXPIRE', KEYS[2], ARGV[1]) end
local receivedAt = redis.call('GET', KEYS[3])
if not receivedAt then
  receivedAt = ARGV[2]
  redis.call('SET', KEYS[3], receivedAt, 'EX', ARGV[3])
end
return {0, tonumber(receivedAt)}
`

function redisSettings() {
  for (const [url, token] of [
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
  ]) {
    if (!url?.trim() || !token?.trim()) continue
    try {
      const endpoint = new URL(url.trim())
      if (endpoint.protocol === 'https:' && !endpoint.username && !endpoint.password) {
        return { url: endpoint.href, token: token.trim() }
      }
    } catch {
      // A malformed endpoint cannot enable the form.
    }
  }
}

async function reserveSubmission(redis: NonNullable<ReturnType<typeof redisSettings>>, ip: string, input: ContactInput): Promise<SubmissionReservation> {
  const digest = (value: string) => createHmac('sha256', redis.token).update(value).digest('hex')
  const fingerprint = digest(JSON.stringify([input.name, input.email, input.subject, input.message]))
  const now = Date.now()
  const response = await upstream(redis.url, {
    method: 'POST', redirect: 'error',
    headers: { Authorization: 'Bearer ' + redis.token, 'Content-Type': 'application/json' },
    body: JSON.stringify([
      'EVAL', reserveScript, '3', contactPrefix + digest(ip), contactPrefix + 'all',
      contactPrefix + 'message:' + fingerprint, String(hourSeconds), String(now), String(duplicateSeconds),
    ]),
  })
  if (!response.ok) throw new Error('Redis request rejected')
  const { result } = await response.json() as { result?: unknown }
  if (!Array.isArray(result) || result.length !== 2 || !result.every(Number.isSafeInteger)) throw new Error('Invalid Redis result')
  const [retryAfter, receivedAt] = result
  if (retryAfter > 0) return { retryAfter }
  if (retryAfter !== 0 || receivedAt <= 0 || receivedAt > now + 60_000) throw new Error('Invalid reservation')
  return { receivedAt, idempotencyKey: `portfolio-contact/${fingerprint}/${receivedAt}` }
}

const handler: Handler = async (request, response) => {
  if (!allow(request, response, 'GET', 'POST')) return
  const key = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM?.trim()
  const redis = redisSettings()
  if (request.method === 'GET') return json(response, 200, { enabled: Boolean(key && from && redis) })
  if (!key || !from || !redis) return json(response, 503, { error: submitError })

  const origin = request.headers.origin
  if (origin) {
    try {
      const expected = process.env.CONTACT_ALLOWED_ORIGIN || ((process.env.VERCEL ? 'https://' : 'http://') + request.headers.host)
      if (new URL(origin).origin !== new URL(expected).origin) throw new Error('Unexpected origin')
    } catch {
      return json(response, 403, { error: submitError })
    }
  }
  if (request.headers['sec-fetch-site'] === 'cross-site') return json(response, 403, { error: submitError })
  if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json(response, 415, { error: submitError })
  }

  let input: unknown
  try {
    input = await readJson(request, 16_384)
  } catch {
    return json(response, 400, { error: submitError })
  }
  const result = contactSchema.safeParse(input)
  if (!result.success || result.data.companyWebsite) return json(response, 422, { error: submitError })
  const forwarded = process.env.VERCEL ? request.headers['x-vercel-forwarded-for'] : undefined
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : undefined) || request.socket.remoteAddress || 'unknown'

  let reservation: SubmissionReservation
  try {
    reservation = await reserveSubmission(redis, ip, result.data)
  } catch {
    console.warn('portfolio.contact.redis_unavailable')
    return json(response, 503, { error: submitError })
  }
  if ('retryAfter' in reservation) {
    response.setHeader('Retry-After', String(reservation.retryAfter))
    return json(response, 429, { error: submitError })
  }

  try {
    const delivery = await upstream('https://api.resend.com/emails', {
      method: 'POST', redirect: 'error',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Idempotency-Key': reservation.idempotencyKey },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: result.data.email,
        ...contactEmail(result.data, reservation.receivedAt),
      }),
    })
    if (delivery.ok) {
      const data = await delivery.json() as { id?: unknown }
      if (typeof data.id === 'string' && data.id.trim()) {
        console.info('portfolio.contact.accepted', data.id)
        return json(response, 200, { sent: true })
      }
    }
    console.warn('portfolio.contact.resend_rejected', delivery.status)
  } catch {
    console.warn('portfolio.contact.resend_unavailable')
  }
  return json(response, 502, { error: submitError })
}

export default handler
