import { z } from 'zod'

const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER)
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(date => {
  const time = Date.parse(date)
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date
})
export const daySchema = z.object({ date: isoDate, count, level: z.number().int().min(0).max(4).optional() })
export type ActivityDay = z.infer<typeof daySchema>
export const repositorySchema = z.object({
  name: z.string(),
  url: z.string().url(),
  language: z.string().nullable(),
  stars: count,
  updated: z.string().datetime(),
})
export const githubSchema = z.object({
  repositories: count,
  followers: count,
  following: count,
  stars: count.nullable(),
  languages: z.array(z.object({ name: z.string(), repositories: count })),
  recent: z.array(repositorySchema),
  curated: z.array(repositorySchema),
  contributions: z.object({ total: count, days: z.array(daySchema).max(380) }).nullable(),
  updated: z.string().datetime(),
})
export type GitHubActivity = z.infer<typeof githubSchema>

// Contract for a provider the site owner is permitted to use.
export const leetcodeSchema = z.object({
  solved: count,
  difficulty: z.object({
    easy: count, medium: count, hard: count,
    totals: z.object({ easy: count, medium: count, hard: count }).optional(),
  }).optional(),
  contestRating: z.number().finite().nonnegative().optional(),
  contestGlobalRank: count.optional(),
  activeDays: count.optional(),
  days: z.array(daySchema).max(380).optional(),
  updated: z.string().datetime(),
})
export type LeetCodeActivity = z.infer<typeof leetcodeSchema>
