import { profile } from './profile'

export const achievements = [
  {
    id: 'hack2skill', rank: 'Top 10', title: 'Hack2skill Hackathon', context: 'Lucknow',
    description: 'Secured a Top 10 position at the Lucknow hackathon through collaborative problem-solving and project development.',
    certificate: '', // TODO: Add /certificates/hack2skill-top10.pdf when available
  },
  {
    id: 'sih', rank: 'Top 50', title: 'Smart India Hackathon 2026', context: 'College-level internal selection · AGRISENSE',
    description: 'Selected among the Top 50 teams during the college-level internal evaluation for Smart India Hackathon.',
    certificate: '', // TODO: Add college-level selection evidence
  },
  {
    id: 'expo', rank: 'Grand Finalist', title: 'College Tech Expo', context: 'AGRISENSE',
    description: 'Reached the final stage of the college technology exhibition with an AI-powered agricultural advisory platform.',
    certificate: '', // TODO: Add the College Tech Expo certificate
  },
  {
    id: 'coding', rank: profile.solved, title: 'DSA Problems Solved', context: profile.leetcodeUsername,
    description: 'Practiced algorithmic problem-solving across fundamental and advanced data structures and algorithms.',
    url: profile.leetcode,
  },
]
