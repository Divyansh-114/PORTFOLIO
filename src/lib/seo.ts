import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { externalUrl } from './links'

export const crawlablePaths = ['/', '/projects', ...projects.map(project => '/projects/' + project.slug), '/certifications', '/resume']
const configured = externalUrl(import.meta.env.VITE_SITE_URL) || externalUrl(profile.siteUrl)
export const siteOrigin = configured ? new URL(configured).origin : ''

export function getSeo(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const project = projects.find(item => '/projects/' + item.slug === path)
  const pages: Record<string, { title: string; description: string }> = {
    '/projects': { title: 'Projects', description: 'Case studies by Divyansh Saini in applied machine learning, deep learning, computer vision and predictive analytics.' },
    '/certifications': { title: 'Certifications', description: 'Professional credentials and certificates for Divyansh Saini.' },
    '/resume': { title: 'Resume', description: 'Resume and contact information for Divyansh Saini, a Computer Science undergraduate specializing in Data Science.' },
  }
  const page = project ? { title: project.title, description: project.description } : pages[path]
  const notFound = !page && path !== '/'
  const title = page ? page.title + ' | ' + profile.name : notFound ? 'Page not found | ' + profile.name : profile.title
  const description = page?.description || (notFound ? 'The requested page could not be found.' : profile.description)
  const canonical = siteOrigin && !notFound ? siteOrigin + path : ''
  const person = { '@type': 'Person', name: profile.name, url: siteOrigin || undefined, email: 'mailto:' + profile.email, sameAs: [profile.github, profile.linkedIn, profile.leetcode, profile.geeksforGeeks, profile.hackerRank], homeLocation: { '@type': 'Place', name: profile.location }, affiliation: { '@type': 'CollegeOrUniversity', name: 'Pranveer Singh Institute of Technology' } }
  const structuredData = notFound ? null : project
    ? { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: project.title, description, url: canonical || undefined, codeRepository: externalUrl(project.githubUrl), programmingLanguage: project.technologies.filter(name => ['Python', 'SQL', 'C++'].includes(name)), author: person }
    : { '@context': 'https://schema.org', ...person }
  return { title, description, canonical, notFound, structuredData, image: siteOrigin ? siteOrigin + '/images/social-preview.png' : '' }
}

export function seoTags(pathname: string) {
  const seo = getSeo(pathname)
  const tags: { element: 'meta' | 'link' | 'script' | 'title'; attrs?: Record<string, string>; value?: string }[] = [
    { element: 'title', value: seo.title },
    { element: 'meta', attrs: { name: 'description', content: seo.description } },
    { element: 'meta', attrs: { property: 'og:title', content: seo.title } },
    { element: 'meta', attrs: { property: 'og:description', content: seo.description } },
    { element: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { element: 'meta', attrs: { property: 'og:site_name', content: profile.name } },
    { element: 'meta', attrs: { name: 'twitter:card', content: seo.image && !seo.notFound ? 'summary_large_image' : 'summary' } },
  ]
  if (seo.canonical) tags.push(
    { element: 'link', attrs: { rel: 'canonical', href: seo.canonical } },
    { element: 'meta', attrs: { property: 'og:url', content: seo.canonical } },
  )
  if (seo.image && !seo.notFound) tags.push(
    { element: 'meta', attrs: { property: 'og:image', content: seo.image } },
    { element: 'meta', attrs: { property: 'og:image:alt', content: profile.name + ' portfolio in machine learning, data science and computer vision' } },
  )
  if (seo.notFound) tags.push({ element: 'meta', attrs: { name: 'robots', content: 'noindex' } })
  if (seo.structuredData) tags.push({ element: 'script', attrs: { type: 'application/ld+json' }, value: JSON.stringify(seo.structuredData).replace(/</g, '\\u003c') })
  return tags
}
