import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { ArrowUpRight, BookOpen, CodeXml, Github, Linkedin, Mail, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import { externalUrl } from '../lib/links'

export const socialLinks = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedIn, Icon: Linkedin },
  { label: 'LeetCode', href: profile.leetcode, Icon: CodeXml },
  { label: 'GeeksforGeeks', href: profile.geeksforGeeks, Icon: BookOpen },
  { label: 'HackerRank', href: profile.hackerRank, Icon: Terminal },
  { label: 'Email', href: 'mailto:' + profile.email, Icon: Mail },
]

export function ExternalLink({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) {
  const url = externalUrl(href)
  return url ? <a href={url} target="_blank" rel="noopener noreferrer" {...props}>{children}</a> : null
}

export function ExternalButton({ href, children }: { href: string; children: ReactNode }) {
  return <ExternalLink className="button secondary" href={href}>{children}<ArrowUpRight size={16} /></ExternalLink>
}

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return <div className="social-links">
    {socialLinks.map(({ label, href, Icon }) => href.startsWith('mailto:')
      ? <a key={label} href={href} aria-label={label}><Icon size={17} />{labels && <span>{label}</span>}</a>
      : <ExternalLink key={label} href={href} aria-label={label}><Icon size={17} />{labels && <span>{label}</span>}</ExternalLink>)}
  </div>
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies and topics">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function SectionHeading({ label, title, description, action, id }: { label?: string; title: string; description?: string; action?: ReactNode; id?: string }) {
  return <header className="section-heading">
    <div>{label && <p className="eyebrow"><span />{label}</p>}<h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
    {action}
  </header>
}

export function Filters({ items, value, onChange, label }: { items: string[]; value: string; onChange: (value: string) => void; label: string }) {
  return <div className="filters" role="group" aria-label={label}>
    {items.map(item => <button key={item} type="button" aria-pressed={value === item} onClick={() => onChange(item)}>{item}</button>)}
  </div>
}
