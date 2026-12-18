import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, Download, Mail, MapPin, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import { localAsset } from '../lib/links'
import { SocialLinks } from '../components/Common'
import OrbitalVisual from '../components/OrbitalVisual'
import { useReducedMotion } from '../lib/useReducedMotion'

function TypingIntroduction() {
  const reduced = useReducedMotion()
  const container = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const target = container.current
    const output = text.current
    if (!target || !output) return
    output.textContent = profile.roles[0]
    if (reduced) return

    let index = 0
    let length = profile.roles[0].length
    let deleting = true
    let timer = 0

    function advance() {
      if (!output) return
      if (deleting && length === 0) {
        index = (index + 1) % profile.roles.length
        deleting = false
      } else {
        length += deleting ? -1 : 1
      }
      const role = profile.roles[index]
      output.textContent = role.slice(0, length)
      const complete = !deleting && length === role.length
      if (complete) deleting = true
      timer = window.setTimeout(advance, complete ? 2550 : deleting ? 25 : 43)
    }

    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer)
      if (entry.isIntersecting) timer = window.setTimeout(advance, 3400)
    })
    observer.observe(target)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [reduced])

  return <div className="typing" ref={container}>
    <Terminal aria-hidden="true" size={19} />
    <span aria-hidden="true"><span ref={text}>{profile.roles[0]}</span><i /></span>
    <span className="sr-only">Internship interests include machine learning engineering, data science and computer vision.</span>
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
      <p className="hero-graduation">B.Tech CSE (Data Science) · Class of {profile.graduationYear}</p>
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
