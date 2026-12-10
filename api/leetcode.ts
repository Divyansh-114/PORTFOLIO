import { profile } from '../src/data/profile.ts'
import { leetcodeSchema, type LeetCodeActivity } from '../src/lib/activity-schema.ts'
import { allow, json, upstream, type Handler } from '../server/http.ts'

let pending: Promise<LeetCodeActivity> | undefined
let cached: { data: LeetCodeActivity; until: number } | undefined

async function fetchActivity(provider: string) {
  const url = new URL(provider)
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('An HTTPS provider is required')
  url.searchParams.set('username', profile.leetcodeUsername)
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (process.env.LEETCODE_PROVIDER_TOKEN) headers.Authorization = 'Bearer ' + process.env.LEETCODE_PROVIDER_TOKEN
  const response = await upstream(url.href, { headers, redirect: 'error' })
  if (!response.ok) throw new Error('LeetCode data unavailable')
  return leetcodeSchema.parse(await response.json())
}

const handler: Handler = async (request, response) => {
  if (!allow(request, response, 'GET')) return
  const provider = process.env.LEETCODE_PROVIDER_URL
  if (!provider) return json(response, 200, { available: false })
  try {
    if (!cached || Date.now() >= cached.until) {
      pending ??= fetchActivity(provider).then(data => {
        cached = { data, until: Date.now() + 900_000 }
        return data
      }).finally(() => { pending = undefined })
      await pending
    }
    json(response, 200, { available: true, activity: cached?.data }, 'public, max-age=60, s-maxage=900, stale-while-revalidate=3600')
  } catch {
    response.setHeader('Retry-After', '300')
    json(response, 503, { error: 'LeetCode activity is temporarily unavailable.' })
  }
}
export default handler
