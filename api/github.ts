import { z } from 'zod'
import { profile } from '../src/data/profile.js'
import { repositories } from '../src/data/repositories.js'
import { githubSchema, type GitHubActivity } from '../src/lib/activity-schema.js'
import { allow, json, upstream, type Handler } from '../server/http.js'

const username = profile.githubUsername
const api = 'https://api.github.com'
const count = z.number().int().nonnegative()
const accountSchema = z.object({ public_repos: count, followers: count, following: count })
const repoSchema = z.object({
  name: z.string(), html_url: z.string().url(), language: z.string().nullable(),
  stargazers_count: count, updated_at: z.string().datetime(),
})
const graphSchema = z.object({
  data: z.object({ user: z.object({ contributionsCollection: z.object({
    contributionCalendar: z.object({
      totalContributions: count,
      weeks: z.array(z.object({ contributionDays: z.array(z.object({
        date: z.string(), contributionCount: count,
        contributionLevel: z.enum(['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE']),
      })) })),
    }),
  }) }) }),
})

let cached: { data: GitHubActivity; until: number; staleUntil: number } | undefined
let pending: Promise<GitHubActivity> | undefined

async function contributionGraph(headers: HeadersInit) {
  if (!process.env.GITHUB_TOKEN) return null
  try {
    const response = await upstream(api + '/graphql', {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }',
        variables: { login: username },
      }),
    })
    if (!response.ok) return null
    const result = graphSchema.safeParse(await response.json())
    if (!result.success) return null
    const calendar = result.data.data.user.contributionsCollection.contributionCalendar
    const levels = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 }
    return {
      total: calendar.totalContributions,
      days: calendar.weeks.flatMap(week => week.contributionDays.map(day => ({
        date: day.date, count: day.contributionCount, level: levels[day.contributionLevel],
      }))),
    }
  } catch {
    return null
  }
}

async function fetchActivity() {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'DS-Portfolio',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN
  const accountRequest = upstream(api + '/users/' + encodeURIComponent(username), { headers })
  const contributionsRequest = contributionGraph(headers)
  const repoUrl = api + '/users/' + encodeURIComponent(username) + '/repos?per_page=100&sort=updated&type=owner&page='
  const [accountResponse, firstPage, contributions] = await Promise.all([accountRequest, upstream(repoUrl + '1', { headers }), contributionsRequest])
  if (!accountResponse.ok || !firstPage.ok) throw new Error('GitHub request failed')
  const account = accountSchema.parse(await accountResponse.json())
  let visible = z.array(repoSchema).parse(await firstPage.json())
  let link = firstPage.headers.get('link') || ''
  // Bound work if the public account grows to hundreds of repositories.
  for (let page = 2; page <= 5 && /rel="next"/.test(link); page += 1) {
    const response = await upstream(repoUrl + page, { headers })
    if (!response.ok) throw new Error('GitHub pagination failed')
    visible = visible.concat(z.array(repoSchema).parse(await response.json()))
    link = response.headers.get('link') || ''
  }
  const complete = !/rel="next"/.test(link) && visible.length === account.public_repos
  const languageCounts = new Map<string, number>()
  for (const repo of visible) if (repo.language) languageCounts.set(repo.language, (languageCounts.get(repo.language) || 0) + 1)
  function summarize(repo: (typeof visible)[number]) {
    return { name: repo.name, url: repo.html_url, language: repo.language, stars: repo.stargazers_count, updated: repo.updated_at }
  }
  return githubSchema.parse({
    repositories: account.public_repos, followers: account.followers, following: account.following,
    stars: complete ? visible.reduce((sum, repo) => sum + repo.stargazers_count, 0) : null,
    languages: [...languageCounts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, number]) => ({ name, repositories: number })),
    recent: visible.slice(0, 4).map(summarize),
    curated: visible.filter(repo => repositories.some(item => item.name.toLowerCase() === repo.name.toLowerCase())).map(summarize),
    contributions,
    updated: new Date().toISOString(),
  })
}

const handler: Handler = async (request, response) => {
  if (!allow(request, response, 'GET')) return
  try {
    if (!cached || Date.now() >= cached.until) {
      pending ??= fetchActivity().then(data => {
        cached = { data, until: Date.now() + 600_000, staleUntil: Date.now() + 3_600_000 }
        return data
      }).finally(() => { pending = undefined })
      await pending
    }
    json(response, 200, cached?.data, 'public, max-age=60, s-maxage=600, stale-while-revalidate=3600')
  } catch {
    if (cached && Date.now() < cached.staleUntil) {
      json(response, 200, cached.data, 'public, max-age=60')
    } else {
      response.setHeader('Retry-After', '300')
      json(response, 503, { error: 'GitHub activity is temporarily unavailable.' })
    }
  }
}
export default handler
