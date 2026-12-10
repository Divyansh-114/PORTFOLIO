import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { SectionHeading } from '../components/Common'
import ProjectCard from '../components/ProjectCard'
import Hero from '../sections/Hero'
import { About, Achievements, CertificationsPreview, Education, Experience, Skills, Statistics } from '../sections/ProfileSections'
import Activity from '../sections/Activity'
import Contact from '../sections/Contact'

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll('.page-section')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-in-view', '')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.03 })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <>
    <div className="hero-zone"><Hero /><Statistics /></div>
    <About />
    <Skills />
    <Experience />
    <section className="page-section shell" id="projects" aria-labelledby="projects-title">
      <SectionHeading label="Selected work" title="Featured projects." id="projects-title" description="Computer vision, applied AI and systems that put machine learning to work."
        action={<Link className="button secondary" to="/projects">All projects <ArrowUpRight size={16} /></Link>} />
      <div className="featured-grid">{projects.filter(project => project.featured).map(project => <ProjectCard key={project.id} project={project} />)}</div>
    </section>
    <Activity />
    <Achievements />
    <CertificationsPreview />
    <Education />
    <Contact />
  </>
}
