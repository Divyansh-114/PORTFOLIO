import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Binary, Github, Star } from 'lucide-react'
import { profile } from '../data/profile'
import { repositories } from '../data/repositories'
import type { ActivityDay, GitHubActivity, LeetCodeActivity } from '../lib/activity-schema'
import { ExternalLink, SectionHeading } from '../components/Common'

const DifficultyChart = lazy(() => import('../components/DifficultyChart'))
const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const dayFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function Heatmap({ days, label }: { days: ActivityDay[]; label: string }) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date))
  if (!sorted.length) return null
  const start = Date.parse(sorted[0].date)
  const dayMs = 86_400_000
  const offset = new Date(start).getUTCDay()
  const dayIndex = new Map(sorted.map(day => [day.date, day]))
  const weeks = Math.ceil((Math.round((Date.parse(sorted[sorted.length - 1].date) - start) / dayMs) + offset + 1) / 7)
  if (weeks > 56) return null
  const weekColumns = Array.from({ length: weeks }, (_, index) => {
    const date = new Date(start + (index * 7 - offset) * dayMs)
    const prior = new Date(date.getTime() - 7 * dayMs)
    return {
      month: index === 0 || date.getUTCMonth() !== prior.getUTCMonth() ? monthFormat.format(index === 0 ? start : date) : '',
      cells: Array.from({ length: 7 }, (_, weekday) => dayIndex.get(new Date(date.getTime() + weekday * dayMs).toISOString().slice(0, 10))),
    }
  })
  const active = sorted.filter(day => day.count > 0)
  return <div className="heatmap">
    <p className="chart-summary">{sorted.reduce((sum, day) => sum + day.count, 0).toLocaleString('en')} {label.toLowerCase()} across {active.length} active days from {dayFormat.format(start)} to {dayFormat.format(Date.parse(sorted[sorted.length - 1].date))}.</p>
    <div className="heatmap-scroll" tabIndex={0} aria-label={label + ' calendar'} role="region">
      <div className="heatmap-weeks" aria-hidden="true">{weekColumns.map((week, index) => <div key={index} className="heatmap-week">
        <span className="heatmap-month">{week.month}</span>
        {week.cells.map((day, weekday) => {
          const intensity = day?.level ?? Math.min(4, day?.count || 0)
          return <span key={weekday} className={day ? 'heatmap-cell intensity-' + intensity : 'heatmap-cell blank'} title={day ? day.date + ' · ' + day.count + ' ' + label.toLowerCase() : undefined} />
        })}
      </div>)}</div>
    </div>
    <div className="heatmap-legend" aria-hidden="true">Less {[0, 1, 2, 3, 4].map(level => <span key={level} className={'heatmap-cell intensity-' + level} />)} More</div>
    <details className="daily-details"><summary>Daily totals</summary><ul>{sorted.map(day => <li key={day.date}><time dateTime={day.date}>{dayFormat.format(Date.parse(day.date))}</time><span>{day.count}</span></li>)}</ul></details>
  </div>
}

function GitHubPanel({ activity }: { activity: GitHubActivity }) {
  const stats = [
    ['Public repos', activity.repositories], ['Followers', activity.followers], ['Following', activity.following],
    ['Public repo stars', activity.stars],
  ] as const
  return <>
    <dl className="activity-metrics">{stats.map(([label, value]) => value === null ? null : <div key={label}><dt>{label}</dt><dd>{value.toLocaleString('en')}</dd></div>)}</dl>
    {activity.contributions
      ? <Heatmap days={activity.contributions.days} label="Contributions" />
      : <p className="muted activity-text">The contribution calendar is currently unavailable.</p>}
    {activity.languages.length > 0 && <div className="activity-text"><h4>Primary languages by repository</h4><ul className="tags">{activity.languages.map(language => <li key={language.name}>{language.name} · {language.repositories}</li>)}</ul></div>}
    {activity.recent.length > 0 && <div className="activity-text"><h4>Recently updated</h4><ul className="activity-recent">{activity.recent.map(repo => <li key={repo.name}><ExternalLink href={repo.url}>{repo.name} <ArrowUpRight size={13} /></ExternalLink></li>)}</ul></div>}
    <p className="activity-date">Updated <time dateTime={activity.updated}>{dayFormat.format(Date.parse(activity.updated))}</time></p>
  </>
}

function LeetCodePanel({ activity }: { activity: LeetCodeActivity }) {
  const { difficulty } = activity
  const values = difficulty ? [
    { name: 'Easy', value: difficulty.easy, total: difficulty.totals?.easy, color: 'var(--easy)' },
    { name: 'Medium', value: difficulty.medium, total: difficulty.totals?.medium, color: 'var(--medium)' },
    { name: 'Hard', value: difficulty.hard, total: difficulty.totals?.hard, color: 'var(--hard)' },
  ] : []
  return <>
    {values.length > 0 && values.some(item => item.value > 0) ? <div className="difficulty-layout">
      <Suspense fallback={<div className="difficulty-ring"><div className="ring-label"><strong>{activity.solved}</strong><span>Solved</span></div></div>}><DifficultyChart values={values} solved={activity.solved} /></Suspense>
      <dl className="difficulty-levels">{values.map(({ name, value, total, color }) => <div key={name}><dt>{name}</dt><dd>{value}{total ? ' / ' + total : ''}</dd>
        {total && total >= value ? <dd className="difficulty-progress"><progress value={value} max={total} aria-label={name + ' problems solved'} style={{ accentColor: color }} /></dd> : null}
      </div>)}</dl>
    </div> : <div className="activity-fallback"><strong>{activity.solved}</strong><span>LeetCode problems solved</span></div>}
    <dl className="activity-metrics">
      {activity.contestRating !== undefined && <div><dt>Contest rating</dt><dd>{activity.contestRating.toFixed(0)}</dd></div>}
      {activity.contestGlobalRank !== undefined && <div><dt>Global contest rank</dt><dd>{activity.contestGlobalRank.toLocaleString('en')}</dd></div>}
      {activity.activeDays !== undefined && <div><dt>Active days</dt><dd>{activity.activeDays}</dd></div>}
    </dl>
    {activity.days && <Heatmap days={activity.days} label="Submissions" />}
    <p className="activity-date">Updated <time dateTime={activity.updated}>{dayFormat.format(Date.parse(activity.updated))}</time></p>
  </>
}

export function MoreRepositories({ activity }: { activity?: GitHubActivity }) {
  return <div className="more-repos">
    <h3>More on GitHub</h3>
    <div className="repo-grid">{repositories.map(repo => {
      const live = activity?.curated.find(item => item.name.toLowerCase() === repo.name.toLowerCase())
      return <article className="surface repo-card" key={repo.name}>
        <Github size={18} aria-hidden="true" /><h4>{repo.title}</h4><p>{repo.description}</p>
        {live && <div className="repo-facts">{live.language && <span>{live.language}</span>}<span><Star size={13} /> {live.stars}</span><time dateTime={live.updated}>{dayFormat.format(Date.parse(live.updated))}</time></div>}
        <ExternalLink className="inline-link" href={repo.url}>View repository <ArrowUpRight size={14} /></ExternalLink>
      </article>
    })}</div>
    <ExternalLink className="inline-link" href={profile.github + '?tab=repositories'}>Explore all GitHub repositories <ArrowUpRight size={16} /></ExternalLink>
  </div>
}

export default function Activity() {
  const target = useRef<HTMLElement>(null)
  const [inRange, setInRange] = useState(false)
  const [github, setGithub] = useState<GitHubActivity | null>()
  const [leetcode, setLeetcode] = useState<LeetCodeActivity | null>()

  useEffect(() => {
    const element = target.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInRange(true); observer.disconnect() }
    }, { rootMargin: '450px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inRange) return
    const controller = new AbortController()
    const get = async (url: string): Promise<unknown> => {
      const response = await fetch(url, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]) })
      if (!response.ok) throw new Error('Activity unavailable')
      return response.json()
    }
    const schema = import('../lib/activity-schema')
    void Promise.all([get('/api/github'), schema]).then(([data, { githubSchema }]) => setGithub(githubSchema.parse(data))).catch(() => { if (!controller.signal.aborted) setGithub(null) })
    void Promise.all([get('/api/leetcode'), schema]).then(([data, { leetcodeSchema }]) => {
      const payload = data as { available?: boolean; activity?: unknown }
      setLeetcode(payload.available === true ? leetcodeSchema.parse(payload.activity) : null)
    }).catch(() => { if (!controller.signal.aborted) setLeetcode(null) })
    return () => controller.abort()
  }, [inRange])

  return <section ref={target} className="page-section shell" id="activity" aria-labelledby="activity-title">
    <SectionHeading label="Coding activity" title="Building & problem solving." id="activity-title" />
    <div className="activity-grid">
      <article id="github" className="surface activity-card">
        <div className="activity-head"><span className="tile-icon"><Github size={21} /></span><div><h3>GitHub activity</h3><p>{profile.githubUsername}</p></div><ExternalLink className="icon-button" href={profile.github} aria-label="Open GitHub profile"><ArrowUpRight size={18} /></ExternalLink></div>
        {github ? <GitHubPanel activity={github} /> : <div className="activity-fallback">
          {github === undefined && inRange ? <div className="skeleton" role="status"><span className="sr-only">Loading GitHub activity</span></div> : <p>{github === null ? 'Live GitHub activity is currently unavailable.' : 'Public repositories and contribution activity.'}</p>}
          <ExternalLink className="inline-link" href={profile.github}>View GitHub profile <ArrowUpRight size={16} /></ExternalLink>
        </div>}
      </article>
      <article id="leetcode" className="surface activity-card">
        <div className="activity-head"><span className="tile-icon"><Binary size={21} /></span><div><h3>LeetCode statistics</h3><p>{profile.leetcodeUsername}</p></div><ExternalLink className="icon-button" href={profile.leetcode} aria-label="Open LeetCode profile"><ArrowUpRight size={18} /></ExternalLink></div>
        {leetcode ? <LeetCodePanel activity={leetcode} /> : <div className="activity-fallback">
          <strong>{profile.solved}</strong><span>DSA problems solved</span>
          {leetcode === null && <p>Live LeetCode statistics are currently unavailable.</p>}
          {leetcode === undefined && inRange && <div className="skeleton small" role="status"><span className="sr-only">Loading LeetCode statistics</span></div>}
          <ExternalLink className="inline-link" href={profile.leetcode}>View LeetCode profile <ArrowUpRight size={16} /></ExternalLink>
        </div>}
      </article>
    </div>
    <MoreRepositories activity={github || undefined} />
  </section>
}
