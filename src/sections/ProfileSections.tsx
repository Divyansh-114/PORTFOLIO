import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, Binary, BookOpen, BrainCircuit, BriefcaseBusiness, ChartNoAxesCombined, CodeXml, Database, GraduationCap, Lightbulb, MapPin, ScanLine, Terminal, Trophy, Workflow } from 'lucide-react'
import { profile } from '../data/profile'
import { achievements } from '../data/achievements'
import { education } from '../data/education'
import { internship } from '../data/experience'
import { certifications } from '../data/certifications'
import { currentlyLearning, skills } from '../data/skills'
import { localAsset } from '../lib/links'
import { useReducedMotion } from '../lib/useReducedMotion'
import { ExternalLink, SectionHeading, Tags } from '../components/Common'
import { CertificateButton, CertificateCard, LinkedInCertificationsButton } from '../components/Certificates'

const stats = [
  { value: profile.solved, label: 'DSA problems solved', Icon: CodeXml },
  { value: education[0].result, label: 'Academic CGPA', Icon: GraduationCap },
  { value: achievements[0].rank, label: 'Hack2skill Hackathon', Icon: Trophy },
  { value: achievements[1].rank, label: 'SIH internal selection', Icon: Award },
  { value: achievements[2].rank, label: 'College Tech Expo', Icon: Lightbulb },
  { value: '1', label: 'Industrial internship', Icon: BriefcaseBusiness },
]

function StatValue({ value }: { value: string }) {
  const element = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(value)
  useEffect(() => {
    const target = element.current
    if (!target || reduced) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [reduced])
  useEffect(() => {
    const match = value.match(/^(\d+)(\+?)$/)
    if (!match || !visible || reduced) return
    let frame = 0
    let start: number | undefined
    const target = Number(match[1])
    function count(now: number) {
      start ??= now
      const progress = Math.min(1, (now - start) / 540)
      setDisplay(Math.round(target * (1 - (1 - progress) ** 3)) + (match?.[2] || ''))
      if (progress < 1) frame = requestAnimationFrame(count)
    }
    frame = requestAnimationFrame(count)
    return () => cancelAnimationFrame(frame)
  }, [value, visible, reduced])
  return <span className="stat-value" ref={element}><span aria-hidden="true">{reduced ? value : display}</span><span className="sr-only">{value}</span></span>
}

export function Statistics() {
  return <section className="stats-band shell" aria-label="Professional statistics">
    <ul>{stats.map(({ value, label, Icon }) => <li key={label}><Icon size={17} aria-hidden="true" /><StatValue value={value} /><span className="stat-label">{label}</span></li>)}</ul>
  </section>
}

export function About() {
  return <section className="page-section shell" id="about" aria-labelledby="about-title">
    <SectionHeading title="About me." id="about-title" />
    <div className="about-grid">
      <div className="surface about-intro">{profile.about.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'lead' : undefined}>{paragraph}</p>)}</div>
      <article className="surface about-focus"><span className="tile-icon"><ScanLine size={20} /></span><h3>Current focus</h3><Tags items={profile.focus} /></article>
      <article className="surface"><span className="tile-icon"><GraduationCap size={20} /></span><h3>Education</h3><p>{education[0].institution}</p><p className="mono inline-detail">{education[0].dates} · {education[0].result} CGPA</p><Link className="inline-link" to="/#education">Academic timeline <ArrowUpRight size={15} /></Link></article>
      <article className="surface"><span className="tile-icon"><Binary size={20} /></span><h3>Problem solving</h3><p>{profile.solved} data structures and algorithms problems solved.</p><ExternalLink className="inline-link" href={profile.leetcode}>LeetCode profile <ArrowUpRight size={15} /></ExternalLink></article>
      <article className="surface about-learning"><span className="tile-icon"><BookOpen size={20} /></span><h3>Currently Learning</h3><Tags items={currentlyLearning} /></article>
    </div>
  </section>
}

const skillIcons = { vision: ScanLine, languages: CodeXml, ml: BrainCircuit, data: Database, nlp: BookOpen, bi: ChartNoAxesCombined, apps: Workflow, tools: Terminal, dsa: Binary }

export function Skills() {
  return <section className="page-section shell" id="skills" aria-labelledby="skills-title">
    <SectionHeading title="Technical skills." id="skills-title" />
    <div className="skill-grid">{skills.map(skill => {
      const Icon = skillIcons[skill.id]
      return <article className="surface skill-card" key={skill.id}>
        <div className="skill-heading"><span className="tile-icon"><Icon size={19} aria-hidden="true" /></span><h3>{skill.title}</h3></div>
        <Tags items={skill.technologies} />
      </article>
    })}</div>
  </section>
}

export function Experience() {
  const certificate = localAsset(internship.certificate)
  return <section className="page-section shell" id="experience" aria-labelledby="experience-title">
    <SectionHeading title="Professional experience." id="experience-title" />
    <div className="timeline">
      <div className="timeline-marker"><BriefcaseBusiness size={19} /></div>
      <article className="surface experience-card">
        <div className="experience-head">
          <div><h3>{internship.title}</h3><p className="experience-company">{internship.company} · {internship.unit}</p></div>
          <div className="experience-date"><strong>{internship.dates}</strong><span>{internship.department} Department</span></div>
        </div>
        <ul className="bullet-list experience-bullets">{internship.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        <Tags items={internship.technologies} />
        {certificate && <a className="inline-link" href={certificate} target="_blank" rel="noopener noreferrer">View internship certificate <ArrowUpRight size={16} /></a>}
      </article>
    </div>
  </section>
}

export function Achievements() {
  return <section className="page-section shell" id="achievements" aria-labelledby="achievements-title">
    <SectionHeading title="Achievements." id="achievements-title" />
    <div className="achievement-grid">{achievements.map((achievement, index) => {
      const Icon = [Trophy, Award, Lightbulb, Binary][index % 4]
      return <article key={achievement.id} className="surface achievement-card"><span className="tile-icon"><Icon size={19} /></span><p className="achievement-rank">{achievement.rank}</p><h3>{achievement.title}</h3><p className="category">{achievement.context}</p><p>{achievement.description}</p>
        {achievement.certificate && <div className="inline-actions">
          <CertificateButton title={achievement.title} document={achievement.certificate} />
          {achievement.verificationUrl && <ExternalLink className="inline-link" href={achievement.verificationUrl} aria-label={`Verify ${achievement.title}`}>Verify <ArrowUpRight size={15} /></ExternalLink>}
        </div>}
        {achievement.related && <Link className="inline-link" to={achievement.related.path}>{achievement.related.label} <ArrowUpRight size={15} /></Link>}
        {achievement.url && <ExternalLink className="inline-link" href={achievement.url}>View LeetCode profile <ArrowUpRight size={15} /></ExternalLink>}
      </article>
    })}</div>
  </section>
}

export function CertificationsPreview() {
  const featured = certifications.filter(certificate => certificate.featured)
  return <section className="page-section shell" id="certifications" aria-labelledby="certifications-title">
    <SectionHeading label="Credentials" title="Certifications." id="certifications-title" />
    <div className="catalog-grid">
      {featured.map(certificate => <CertificateCard key={certificate.id} certificate={certificate} />)}
    </div>
    <div className="inline-actions subpage-followup">
      <Link to="/certifications" className="button secondary">All portfolio certifications <ArrowUpRight size={16} /></Link>
      <LinkedInCertificationsButton />
    </div>
  </section>
}

export function Education() {
  return <section className="page-section shell" id="education" aria-labelledby="education-title">
    <SectionHeading label="Education" title="Academic background." id="education-title" />
    <div className="timeline education-timeline">{education.map(item => <div className="education-entry" key={item.title}>
      <span className="timeline-marker"><GraduationCap size={19} /></span>
      <article className="surface education-card">
        <div>{item.dates && <p className="category">{item.dates}</p>}<h3>{item.title}</h3><p className="education-institution"><MapPin size={15} aria-hidden="true" />{item.institution}</p>{item.detail && <p>{item.detail}</p>}{item.board && <p>{item.board}</p>}</div>
        <div className="education-result"><strong>{item.result}</strong><span>{item.metric}</span></div>
      </article>
    </div>)}</div>
  </section>
}
