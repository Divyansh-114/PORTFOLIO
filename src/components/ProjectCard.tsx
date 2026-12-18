import { useId } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, FileText, Github, Play } from 'lucide-react'
import type { Project } from '../data/projects'
import { externalUrl, localAsset } from '../lib/links'
import { ExternalLink, Tags } from './Common'

export function ProjectArt({ project, eager = false }: { project: Project; eager?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const image = project.thumbnail
  const thumbnail = localAsset(image?.src)
  if (thumbnail && image) return <div className="project-art project-screenshot">
    <img src={thumbnail} loading={eager ? 'eager' : 'lazy'} decoding="async" width={image.width} height={image.height} alt={image.alt} />
  </div>

  return <div className={'project-art art-' + project.artwork} aria-hidden="true">
    <svg viewBox="0 0 520 222" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="currentColor" strokeOpacity=".18" /></pattern>
        <radialGradient id={id + 'fade'}><stop offset="0" stopColor="white" /><stop offset="1" stopColor="white" stopOpacity=".04" /></radialGradient>
        <mask id={id + 'mask'}><rect width="520" height="222" fill={'url(#' + id + 'fade)'} /></mask>
      </defs>
      <rect width="520" height="222" fill={'url(#' + id + ')'} mask={'url(#' + id + 'mask)'} />
      {project.artwork === 'vision' && <g fill="none" stroke="currentColor">
        <path opacity=".32" d="M126 44v-11h22m226 0h22v11M126 174v13h22m226 0h22v-13M260 0v29m0 162v31M85 111h39m273 0h39" />
        <ellipse cx="261" cy="114" rx="96" ry="70" strokeDasharray="2 8" opacity=".48" transform="rotate(-23 261 114)" />
        <path d="M194 149C197 66 265 56 332 60c-4 61-33 108-115 99l-23-10Z" fill="currentColor" fillOpacity=".13" strokeWidth="1.7" />
        <path d="M178 173 306 77m-104 79 1-35m23 17 6-47m22 28 1-43m-9 68 45-8m-19-29 41-4" opacity=".81" />
        <path d="M164 159h28v-28m141-62h27v-28M205 175h89" strokeDasharray="4 4" opacity=".6" />
        <circle cx="260" cy="111" r="4" fill="currentColor" />
      </g>}
      {project.artwork === 'field' && <g stroke="currentColor" fill="none" transform="translate(260 113)">
        {[0, 1, 2, 3, 4].map(row => <path key={row} opacity={0.8 - row * 0.11} transform={'translate(0 ' + (row * 14 - 28) + ')'} d="M0-59 127 0 0 59-127 0Z M-64-29 63 29m0-58L-64 29M-96-15 33 44m63-59L-33 44M-32-44 96 15m-64-59L-96 15" />)}
        <path d="M0-5v-54m0 33c-25-1-31-13-32-24 18-1 29 9 32 24Zm0-13c21 0 30-11 32-25C15-65 4-54 0-39Z" fill="currentColor" fillOpacity=".2" strokeWidth="1.6" />
      </g>}
      {(project.artwork === 'signal' || project.artwork === 'regression') && <g stroke="currentColor" fill="none">
        <path opacity=".45" d="M127 38v139h276M138 156h254M138 121h254M138 86h254M138 51h254" strokeDasharray="3 5" />
        <path d="m153 147 48-16 39 9 42-44 42 6 52-52v113H153Z" fill="currentColor" fillOpacity=".10" stroke="none" />
        <path d="m153 147 48-16 39 9 42-44 42 6 52-52" strokeWidth="2" />
        {[[153,147],[201,131],[240,140],[282,96],[324,102],[376,50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="currentColor" />)}
      </g>}
      {['language', 'binary', 'network'].includes(project.artwork) && <g stroke="currentColor" fill="none">
        {[69, 111, 153].map(y => <path key={y} d={'M166 ' + y + ' 262 69m-96 ' + (y - 69) + ' 96 ' + (111-y) + 'm-96 ' + (y - 111) + ' 96 ' + (153-y)} opacity=".35" />)}
        {[69, 111, 153].map(y => <path key={y} d={'M262 ' + y + ' 356 85M262 ' + y + ' 356 137'} opacity=".45" />)}
        {[166,262,356].map(x => (x === 356 ? [85,137] : [69,111,153]).map(y => <circle key={x + '-' + y} cx={x} cy={y} r={x === 262 ? 12 : 9} fill="currentColor" fillOpacity=".23" />))}
      </g>}
    </svg>
  </div>
}

export function ProjectLinks({ project, caseStudy = false }: { project: Project; caseStudy?: boolean }) {
  const demoUrl = project.liveDemoAvailable === false ? undefined : externalUrl(project.liveDemoUrl)
  const links = [
    { label: 'GitHub', url: externalUrl(project.githubUrl, 'github.com'), Icon: Github },
    { label: 'Notebook', url: externalUrl(project.notebookUrl), Icon: BookOpen },
    { label: 'Watch demo', url: externalUrl(project.videoDemoUrl), Icon: Play },
    { label: 'Documentation', url: externalUrl(project.documentationUrl), Icon: FileText },
  ]
  return <div className="project-links">
    {demoUrl && <ExternalLink className="button primary live-demo-link" href={demoUrl} aria-label={'Live Demo for ' + project.title}>Live Demo <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>}
    {caseStudy && <Link className="case-link" aria-label={'Case study for ' + project.title} to={'/projects/' + project.slug}>Case Study <ArrowUpRight size={15} /></Link>}
    {links.map(({ label, url, Icon }) => url && <ExternalLink key={label} href={url} aria-label={label + ' for ' + project.title}><Icon size={15} />{label}</ExternalLink>)}
  </div>
}

export default function ProjectCard({ project, spotlight = false }: { project: Project; spotlight?: boolean }) {
  return <article className={'project-card surface' + (spotlight ? ' project-spotlight' : '')}>
    <ProjectArt project={project} />
    <div className="project-card-body">
      <p className="category">{project.category}</p>
      <h3><Link to={'/projects/' + project.slug}>{project.title}</Link></h3>
      {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
      <p>{project.description}</p>
      <div className="project-evidence">
        {project.highlightScope && <p className="evidence-label">{project.highlightScope}</p>}
        <ul className="project-highlights">{project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
      </div>
      <Tags items={project.technologies.slice(0, 4)} />
      <ProjectLinks project={project} caseStudy />
    </div>
  </article>
}
