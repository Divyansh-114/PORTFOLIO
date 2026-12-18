import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, FileText, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { navigation, sectionUrl } from '../lib/navigation'
import { SocialLinks } from './Common'

const Palette = lazy(() => import('./Palette'))

function useActiveSection() {
  const { pathname, hash } = useLocation()
  const [active, setActive] = useState('')
  useEffect(() => {
    if (pathname !== '/') return
    let frame = 0
    const destinations = navigation.map(item => [item.hash, document.getElementById(item.hash || 'home')] as const)
    const update = () => {
      let current = ''
      for (const [section, element] of destinations) {
        if (element && element.getBoundingClientRect().top <= 170) current = section
      }
      setActive(current)
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname, hash])
  const path = pathname.replace(/\/+$/, '') || '/'
  const projectPath = path === '/projects' || projects.some(item => path === '/projects/' + item.slug)
  return path === '/' ? active : projectPath ? 'projects' : path === '/certifications' ? 'certifications' : null
}

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const active = useActiveSection()
  const [theme, setTheme] = useState('dark')
  const [mac, setMac] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteLoaded, setPaletteLoaded] = useState(false)
  const previousFocus = useRef<HTMLElement | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
  }, [])

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!paletteOpen) previousFocus.current = document.activeElement as HTMLElement | null
        setMenuOpen(false)
        setPaletteLoaded(true)
        setPaletteOpen(!paletteOpen)
        if (paletteOpen) requestAnimationFrame(() => previousFocus.current?.focus())
      }
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [menuOpen, paletteOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.key])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('ds-theme', next) } catch { /* Theme still applies for this session. */ }
    setTheme(next)
  }

  function openPalette() {
    previousFocus.current = document.activeElement as HTMLElement | null
    setMenuOpen(false)
    setPaletteLoaded(true)
    setPaletteOpen(true)
  }

  function closePalette(restoreFocus = true) {
    setPaletteOpen(false)
    if (restoreFocus) requestAnimationFrame(() => previousFocus.current?.focus())
  }

  const links = (desktop = false) => navigation.filter(item => !desktop || !item.secondary).map(item => <Link
    key={item.label}
    className={active === item.hash ? 'active' : ''}
    aria-current={active === item.hash ? 'location' : undefined}
    to={sectionUrl(item.hash)}
    onClick={() => setMenuOpen(false)}
  >{item.label}</Link>)

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header shell">
      <div className="navigation-bar">
        <Link to="/" className="brand" aria-label={profile.monogram + ' ' + profile.name + ' home'}><span className="monogram">{profile.monogram}</span><span>{profile.name}</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links(true)}</nav>
        <div className="nav-actions">
          <Link to="/resume" className="icon-button nav-resume" aria-label="View resume" title="View resume"><FileText size={17} aria-hidden="true" /><span>Resume</span></Link>
          <button type="button" className="command-trigger" title="Open command palette" aria-keyshortcuts="Control+k Meta+k" onClick={openPalette}>
            <Search size={17} aria-hidden="true" /><span className="sr-only">Open command palette</span><span className="shortcut">{mac ? '⌘ K' : 'Ctrl K'}</span>
          </button>
          <button type="button" className="icon-button theme-button" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button ref={menuButton} type="button" className="icon-button mobile-trigger" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" data-open={menuOpen} inert={!menuOpen}>{links()}<Link to="/resume">Resume</Link></nav>
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div><Link to="/" className="brand"><span className="monogram">{profile.monogram}</span>{profile.name}</Link><p>Machine Learning · Data Science · Computer Vision</p></div>
          <SocialLinks />
          <div className="inline-actions">
            <Link className="button secondary" to="/resume">View resume</Link>
            <button className="button secondary" onClick={() => {
              window.scrollTo({ top: 0, behavior: 'auto' })
              document.getElementById('main-content')?.focus({ preventScroll: true })
            }} type="button">Back to top <ArrowUp size={16} /></button>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} {profile.name}</span></div>
      </div>
    </footer>
    {paletteLoaded && <Suspense fallback={null}><Palette open={paletteOpen} close={closePalette} toggleTheme={toggleTheme} /></Suspense>}
  </>
}
