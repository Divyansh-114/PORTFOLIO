import { lazy } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { type Pages } from './App'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './styles/main.css'
import './styles/details.css'

const pages: Pages = {
  home: lazy(() => import('./pages/Home')),
  projects: lazy(() => import('./pages/Projects')),
  detail: lazy(() => import('./pages/ProjectDetail')),
  certificates: lazy(() => import('./pages/Certifications')),
  resume: lazy(() => import('./pages/Resume')),
  notFound: lazy(() => import('./pages/NotFound')),
}

const container = document.getElementById('root')
if (!container) throw new Error('Missing application root')
const app = <BrowserRouter><App pages={pages} /></BrowserRouter>
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
