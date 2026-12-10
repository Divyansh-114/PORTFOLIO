import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Certifications from './pages/Certifications'
import Resume from './pages/Resume'
import NotFound from './pages/NotFound'
export { crawlablePaths, seoTags, siteOrigin } from './lib/seo'

const pages = { home: Home, projects: Projects, detail: ProjectDetail, certificates: Certifications, resume: Resume, notFound: NotFound }

export function render(path: string) {
  return renderToString(<StaticRouter location={path}><App pages={pages} /></StaticRouter>)
}
