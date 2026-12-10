import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { categories, projects } from '../data/projects'
import { Filters } from '../components/Common'
import ProjectCard from '../components/ProjectCard'
import { MoreRepositories } from '../sections/Activity'

const all = 'All projects'
const filters = [all, ...categories.filter(category => projects.some(project => project.filters.includes(category)))]

export default function ProjectsPage() {
  const [selected, setSelected] = useState(all)
  const filtered = selected === all ? projects : projects.filter(project => project.filters.some(category => category === selected))

  return <div className="shell subpage">
    <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> Home</Link>
    <header className="subpage-heading"><h1>Projects.</h1><p>Explore my work in computer vision, applied machine learning and data science.</p></header>
    <Filters items={filters} value={selected} onChange={setSelected} label="Filter projects by category" />
    <p className="sr-only" role="status">{filtered.length} projects shown</p>
    <div className="catalog-grid">
      <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation}><AnimatePresence initial={false}>
        {filtered.map(project => <m.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}><ProjectCard project={project} /></m.div>)}
      </AnimatePresence></LazyMotion></MotionConfig>
    </div>
    <MoreRepositories />
  </div>
}
