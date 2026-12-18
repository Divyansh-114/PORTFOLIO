import type { CertificateDocument } from './certifications'
import { education } from './education'
import { profile } from './profile'

interface Achievement {
  id: string
  rank: string
  title: string
  context: string
  description: string
  certificate?: CertificateDocument
  verificationUrl?: string
  url?: string
  related?: { path: string; label: string }
}

export const achievements: Achievement[] = [
  {
    id: 'hack2skill', rank: 'Top 10', title: 'Hack2skill Hackathon', context: 'Lucknow',
    description: 'Secured a Top 10 position at the Lucknow hackathon through collaborative problem-solving and project development.',
  },
  {
    id: 'sih', rank: 'Top 50', title: 'Smart India Hackathon 2026', context: 'College-level internal selection · AGRISENSE',
    description: 'Selected among the Top 50 teams during the college-level internal evaluation for Smart India Hackathon.',
    related: { path: '/projects/agrisense#recognition', label: 'AGRISENSE case study' },
  },
  {
    id: 'expo', rank: 'Grand Finalist', title: 'College Tech Expo', context: 'AGRISENSE',
    description: 'Reached the final stage of the college technology exhibition with an AI-powered agricultural advisory platform.',
    related: { path: '/projects/agrisense#recognition', label: 'AGRISENSE case study' },
  },
  {
    id: 'coding', rank: profile.solved, title: 'DSA Problems Solved', context: 'Competitive programming',
    description: 'Practiced algorithm design through graph, tree and dynamic programming problems.',
    url: profile.leetcode,
  },
  {
    id: 'academic', rank: education[0].result, title: 'Academic CGPA', context: 'B.Tech CSE (Data Science) · PSIT Kanpur',
    description: 'Cumulative grade point average in the undergraduate program.',
    related: { path: '/#education', label: 'Academic timeline' },
  },
  {
    id: 'hackindia-spark-6', rank: 'Participant', title: 'HackIndia Spark 6', context: 'NIT Delhi · Bellatrix 2026',
    description: 'Participated in HackIndia Spark 6, organized by the National Institute of Technology, Delhi.',
    certificate: { image: '/certificates/hackindia-spark-6.webp', original: '/certificates/hackindia-spark-6.pdf' },
    verificationUrl: 'https://unstop.com/certificate-preview/17eb45e1-0957-48e3-bc6e-6e72c0c6a38d',
  },
  {
    id: 'adobe-university-hackathon', rank: 'Participant', title: 'Adobe University Hackathon', context: 'Adobe',
    description: 'Participated in the Adobe University Hackathon while studying at PSIT Kanpur.',
    certificate: { image: '/certificates/adobe-university-hackathon.webp', original: '/certificates/adobe-university-hackathon.pdf' },
    verificationUrl: 'https://unstop.com/certificate-preview/7c5a6198-1c72-4172-a874-972e6e8a0188',
  },
]
