import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, type ModelComparisonRow, type ProjectImage } from '../data/projects'
import { localAsset } from '../lib/links'
import { ExternalLink, Tags } from '../components/Common'
import ProjectCard, { ProjectArt, ProjectLinks } from '../components/ProjectCard'
import NotFound from './NotFound'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function Figure({ image, fullSize = false }: { image: ProjectImage; fullSize?: boolean }) {
  const src = localAsset(image.src)
  if (!src) return null
  const thumbnail = <img src={src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
  return <figure className="case-figure">
    {fullSize ? <a href={src} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size image of ' + image.alt}>{thumbnail}</a> : thumbnail}
    {image.caption && <figcaption>{image.caption}</figcaption>}
  </figure>
}

function ModelComparison({ comparison }: { comparison: ModelComparisonRow[] }) {
  const scale = Math.ceil(Math.max(...comparison.map(row => row.testMae)) / 25_000) * 25_000
  return <figure className="evaluation-chart">
    <figcaption><h3>Held-out mean absolute error</h3><p>Shortlisted Colab models. Lower error is better.</p></figcaption>
    <ol>{comparison.map(row => <li key={row.model}>
      <div className="model-bar-label"><strong>{row.model}{row.selected && <span> · Selected on validation</span>}</strong><strong>{inr.format(row.testMae)}</strong></div>
      <div className="model-bar" aria-hidden="true"><span style={{ width: (row.testMae / scale) * 100 + '%' }} /></div>
      <p>Validation MAE {inr.format(row.validationMae)} · Held-out R² {row.testR2.toFixed(3)}</p>
    </li>)}</ol>
    <div className="model-bar-axis" aria-hidden="true"><span>{inr.format(0)}</span><span>{inr.format(scale)}</span></div>
  </figure>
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
    { id: 'architecture', title: project.architecture ? 'System architecture' : 'Technical workflow' },
    ...project.sections.map((section, index) => ({ id: 'method-' + index, title: section.title })),
    ...(hasEvaluation ? [{ id: 'results', title: project.evaluation?.title ?? 'Evaluation results' }] : []),
    ...(media.length ? [{ id: 'gallery', title: 'Screenshots' }] : []),
    ...(project.achievements.length ? [{ id: 'recognition', title: 'Recognition' }] : []),
    { id: 'resources', title: 'Project links' },
  ]
  return <div className="shell subpage detail-page">
    <Link to="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
    <header className="detail-hero surface">
      <div className="detail-hero-copy">
        <p className="eyebrow"><span />{project.category}</p><h1>{project.title}</h1>
        {project.subtitle && <p className="detail-subtitle">{project.subtitle}</p>}
        <p>{project.description}</p><p className="category">{project.status}</p>
        <ProjectLinks project={project} />
        {hasEvaluation && <a className="inline-link evaluation-jump" href="#results">View evaluation results <ArrowRight size={15} aria-hidden="true" /></a>}
      </div>
      <ProjectArt project={project} eager />
    </header>
    <div className="case-layout">
      <aside className="case-aside"><nav aria-label="Case study contents"><details><summary>On this page</summary><ul>{contents.map(item => <li key={item.id}><a href={'#' + item.id}>{item.title}</a></li>)}</ul></details></nav></aside>
      <article className="case-content">
        <section id="overview"><h2>Overview</h2><p>{project.detailedDescription}</p><Tags items={project.technologies} /></section>
        <section id="architecture"><h2>{project.architecture ? 'System architecture' : 'Technical workflow'}</h2>
          {project.architecture ? <figure className="architecture-diagram" aria-label={project.title + ' system architecture'}>
            <ol className="architecture-flow">
              {project.architecture.flow.map((node, index, nodes) => <li key={node.title}>
                <div className="architecture-node"><h3>{node.title}</h3><p>{node.detail}</p></div>
                {index < nodes.length - 1 && <ArrowRight size={16} aria-hidden="true" />}
              </li>)}
            </ol>
            <ul className="architecture-services">
              {project.architecture.services.map(node => <li className="architecture-node" key={node.title}><h3>{node.title}</h3><p>{node.detail}</p></li>)}
            </ul>
          </figure> : <ol className="workflow">{project.workflow.map((step, index) => <li key={step}><span>{step}</span>{index < project.workflow.length - 1 && <ArrowRight size={16} aria-hidden="true" />}</li>)}</ol>}
          {project.architectureFigure && <Figure image={project.architectureFigure} />}
        </section>
        {project.sections.map((section, index) => <section key={section.title} id={'method-' + index}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        {hasEvaluation && <section id="results"><h2>{project.evaluation?.title ?? 'Evaluation results'}</h2>
          {project.evaluation && <p>{project.evaluation.protocol}</p>}
          <dl className="case-metrics">{project.modelMetrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd>{metric.sourceUrl && <dd><ExternalLink className="inline-link" href={metric.sourceUrl} aria-label={'Source for ' + metric.label}>Notebook <ArrowUpRight size={14} /></ExternalLink></dd>}</div>)}</dl>
          {project.evaluation?.comparison && <ModelComparison comparison={project.evaluation.comparison} />}
          {figures.length > 0 && <div className="case-gallery">{figures.map(image => <Figure key={image.src} image={image} fullSize />)}</div>}
          {examples.length > 0 && <><h3>Inference examples</h3><div className="case-gallery">{examples.map(image => <div key={image.src}><Figure image={image} /><p>{image.prediction}{image.confidence && ' · ' + image.confidence + ' confidence'}</p></div>)}</div></>}
          {project.evaluation && <ExternalLink className="inline-link case-source" href={project.evaluation.sourceUrl}>View source data <ArrowUpRight size={15} /></ExternalLink>}
        </section>}
        {media.length > 0 && <section id="gallery"><h2>Screenshots</h2><div className="case-gallery">{media.map(image => <Figure key={image.src} image={image} fullSize />)}</div></section>}
        {project.achievements.length > 0 && <section id="recognition"><h2>Recognition</h2><ul className="bullet-list">{project.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul></section>}
        <section id="resources"><h2>Project links</h2><ProjectLinks project={project} /></section>
      </article>
    </div>
    {related.length > 0 && <section className="related-projects"><h2>Related projects</h2><div className="related-grid">{related.map(item => <ProjectCard key={item.id} project={item} />)}</div></section>}
  </div>
}
