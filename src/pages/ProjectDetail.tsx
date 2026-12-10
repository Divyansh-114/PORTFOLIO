import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, type ProjectImage } from '../data/projects'
import { externalUrl, localAsset } from '../lib/links'
import { ExternalLink, Tags } from '../components/Common'
import ProjectCard, { ProjectArt, ProjectLinks } from '../components/ProjectCard'
import NotFound from './NotFound'

function Figure({ image }: { image: ProjectImage }) {
  const src = localAsset(image.src)
  return src ? <figure className="case-figure"><img src={src} alt={image.alt} loading="lazy" />{image.caption && <figcaption>{image.caption}</figcaption>}</figure> : null
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound />
  const media = project.screenshots.filter(image => localAsset(image.src))
  const figures = project.evaluationFigures.filter(image => localAsset(image.src))
  const examples = project.inferenceExamples.filter(image => localAsset(image.src))
  const hasEvaluation = Boolean(figures.length || examples.length || project.modelMetrics.length)
  const related = projects.filter(item => item.id !== project.id && item.filters.some(category => project.filters.includes(category))).slice(0, 2)
  const contents = [
    { id: 'overview', title: 'Overview' },
    { id: 'architecture', title: 'Technical workflow' },
    ...project.sections.map((section, index) => ({ id: 'method-' + index, title: section.title })),
    ...(hasEvaluation ? [{ id: 'results', title: 'Verified results' }] : []),
    ...(media.length ? [{ id: 'gallery', title: 'Screenshots' }] : []),
    ...(project.achievements.length ? [{ id: 'recognition', title: 'Recognition' }] : []),
  ]
  return <div className="shell subpage detail-page">
    <Link to="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
    <header className="detail-hero surface">
      <div className="detail-hero-copy"><p className="eyebrow"><span />{project.category}</p><h1>{project.title}</h1><p>{project.description}</p><p className="category">{project.status}</p><ProjectLinks project={project} />{project.liveDemoAvailable === false && <p className="demo-status">Live demo currently unavailable.</p>}</div>
      <ProjectArt project={project} eager />
    </header>
    <div className="case-layout">
      <aside className="case-aside"><nav aria-label="Case study contents"><h2>On this page</h2><ul>{contents.map(item => <li key={item.id}><a href={'#' + item.id}>{item.title}</a></li>)}</ul></nav></aside>
      <article className="case-content">
        <section id="overview"><h2>Overview</h2><p>{project.detailedDescription}</p><Tags items={project.technologies} /></section>
        <section id="architecture"><h2>Technical workflow</h2><ol className="workflow">{project.workflow.map((step, index) => <li key={step}><span>{step}</span>{index < project.workflow.length - 1 && <ArrowRight size={16} aria-hidden="true" />}</li>)}</ol>
          {project.architectureFigure && <Figure image={project.architectureFigure} />}
        </section>
        {project.sections.map((section, index) => <section key={section.title} id={'method-' + index}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        {hasEvaluation && <section id="results"><h2>Verified results</h2>
          <dl className="case-metrics">{project.modelMetrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd>{externalUrl(metric.sourceUrl) && <dd><ExternalLink className="inline-link" href={metric.sourceUrl}>Source <ArrowUpRight size={14} /></ExternalLink></dd>}</div>)}</dl>
          <div className="case-gallery">{figures.map(image => <Figure key={image.src} image={image} />)}</div>
          {examples.length > 0 && <><h3>Inference examples</h3><div className="case-gallery">{examples.map(image => <div key={image.src}><Figure image={image} /><p>{image.prediction}{image.confidence && ' · ' + image.confidence + ' confidence'}</p></div>)}</div></>}
        </section>}
        {media.length > 0 && <section id="gallery"><h2>Screenshots</h2><div className="case-gallery">{media.map(image => <Figure key={image.src} image={image} />)}</div></section>}
        {project.achievements.length > 0 && <section id="recognition"><h2>Recognition</h2><ul className="bullet-list">{project.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul></section>}
      </article>
    </div>
    {related.length > 0 && <section className="related-projects"><h2>Related projects</h2><div className="related-grid">{related.map(item => <ProjectCard key={item.id} project={item} />)}</div></section>}
  </div>
}
