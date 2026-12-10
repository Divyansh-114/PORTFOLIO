import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, Download, Mail, MapPin, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import { localAsset } from '../lib/links'
import { SocialLinks } from '../components/Common'
import OrbitalVisual from '../components/OrbitalVisual'
import { useReducedMotion } from '../lib/useReducedMotion'

function TypingIntroduction() {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ role: 0, length: profile.roles[0].length, deleting: false })
  const role = profile.roles[state.role]
  useEffect(() => {
    if (reduced) return
    const done = state.length === role.length
    const delay = state.deleting ? 22 : done ? 2350 : 42
    const timer = window.setTimeout(() => {
      if (done && !state.deleting) {
        setState({ ...state, deleting: true })
      } else if (state.deleting && state.length === 0) {
        setState({ role: (state.role + 1) % profile.roles.length, length: 0, deleting: false })
      } else {
        setState({ ...state, length: state.length + (state.deleting ? -1 : 1) })
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [reduced, role, state])

  return <div className="typing">
    <Terminal aria-hidden="true" size={19} />
    <span aria-hidden="true">{reduced ? profile.roles[0] : role.slice(0, state.length)}<i /></span>
    <span className="sr-only">Career interests include machine learning engineering, data science, data analysis, deep learning and computer vision.</span>
  </div>
}

export default function Hero() {
  const resume = localAsset(profile.resume)
  return <section id="home" className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="availability"><span />{profile.available}</p>
      <h1 id="hero-title">Hi, I’m <span>{profile.name}.</span></h1>
      <TypingIntroduction />
      <p className="hero-description">{profile.introduction}</p>
      <div className="hero-actions">
        <Link to="/#projects" className="button primary" onPointerMove={event => {
          if (event.pointerType === 'touch') return
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--button-x', ((event.clientX - rect.left) / rect.width - .5) * 5 + 'px')
          event.currentTarget.style.setProperty('--button-y', ((event.clientY - rect.top) / rect.height - .5) * 4 + 'px')
        }} onPointerLeave={event => {
          event.currentTarget.style.removeProperty('--button-x')
          event.currentTarget.style.removeProperty('--button-y')
        }}>Explore My Work <ArrowDownRight size={17} /></Link>
        {resume
          ? <a href={resume} download className="button secondary"><Download size={16} /> Download Resume</a>
          : <Link to="/resume" className="button secondary"><Download size={16} /> Download Resume</Link>}
        <Link to="/#contact" className="button text-button"><Mail size={16} /> Let’s Connect <ArrowRight size={15} /></Link>
      </div>
      <div className="hero-meta">
        <SocialLinks />
        <span className="hero-location"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
      </div>
    </div>
    <OrbitalVisual />
  </section>
}
