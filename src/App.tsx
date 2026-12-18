import { Suspense, useEffect, useRef, type ComponentType } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Layout from './components/Layout'
import { seoTags } from './lib/seo'

export type Pages = Record<'home' | 'projects' | 'detail' | 'certificates' | 'resume' | 'notFound', ComponentType>

function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef('')
  const firstSeo = useRef(true)
  const positions = useRef(new Map<string, number>())

  useEffect(() => {
    if (firstSeo.current) {
      firstSeo.current = false
      if (document.querySelector('title[data-route-seo]')) return
    }
    document.querySelectorAll('title, [data-route-seo]').forEach(node => node.remove())
    for (const tag of seoTags(pathname)) {
      const node = document.createElement(tag.element)
      node.dataset.routeSeo = ''
      for (const [name, value] of Object.entries(tag.attrs || {})) node.setAttribute(name, value)
      if (tag.value) node.textContent = tag.value
      document.head.append(node)
    }
  }, [pathname])

  useEffect(() => {
    const initial = !previous.current
    const historyPositions = positions.current
    previous.current = key
    const frame = requestAnimationFrame(() => {
      let target: HTMLElement | null = null
      if (hash) {
        try { target = document.getElementById(decodeURIComponent(hash.slice(1))) } catch { /* Malformed URL fragment. */ }
      }
      if (target) {
        target.scrollIntoView({ behavior: initial || pathname !== '/' ? 'instant' : 'auto' })
        if (!initial) {
          target.tabIndex = -1
          target.focus({ preventScroll: true })
        }
      } else if (!initial) {
        window.scrollTo({ top: navigationType === 'POP' ? historyPositions.get(key) || 0 : 0, behavior: 'instant' })
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }
    })
    let position = window.scrollY
    const track = () => { position = window.scrollY }
    window.addEventListener('scroll', track, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', track)
      if (historyPositions.size > 80) historyPositions.clear()
      historyPositions.set(key, position)
    }
  }, [pathname, hash, key, navigationType])

  return null
}

export default function App({ pages }: { pages: Pages }) {
  const { home: Home, projects: Projects, detail: Detail, certificates: Certificates, resume: Resume, notFound: NotFound } = pages
  return <Layout><Suspense fallback={<div className="shell route-loading" role="status">Loading page…</div>}>
      <Routes>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<Detail />} />
        <Route path="certifications" element={<Certificates />} />
        <Route path="resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <RouteEffects />
  </Suspense></Layout>
}
