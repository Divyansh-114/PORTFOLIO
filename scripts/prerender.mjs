import { mkdtemp, readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { join, dirname, relative, isAbsolute } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const ssr = await mkdtemp(join(process.cwd(), '.prerender-'))
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

try {
  await build({ build: { ssr: 'src/entry-server.tsx', outDir: ssr, emptyOutDir: true, copyPublicDir: false } })
  const { render, crawlablePaths, seoTags, siteOrigin } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)
  const template = await readFile('dist/index.html', 'utf8')
  for (const path of [...crawlablePaths, '/404']) {
    const tags = seoTags(path).map(({ element, attrs, value }) => {
      const attributes = Object.entries(attrs || {}).map(([name, content]) => ' ' + name + '="' + escape(content) + '"').join('')
      const start = '<' + element + ' data-route-seo=""' + attributes + '>'
      if (element === 'meta' || element === 'link') return start
      return start + (element === 'script' ? value : escape(value || '')) + '</' + element + '>'
    }).join('\n    ')
    const page = template.replace(/<title>.*?<\/title>\s*<!--route-meta-->/s, () => tags)
      .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>')
    const destination = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, page)
  }
  if (siteOrigin) {
    const urls = crawlablePaths.map(path => '  <url><loc>' + escape(siteOrigin + path) + '</loc></url>').join('\n')
    await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n')
    await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + siteOrigin + '/sitemap.xml\n')
  }
  console.log('Prerendered ' + (crawlablePaths.length + 1) + ' portfolio routes.')
} finally {
  const stagingPath = relative(process.cwd(), ssr)
  if (!isAbsolute(stagingPath) && /^\.prerender-[a-z\d]+$/i.test(stagingPath)) {
    await rm(ssr, { recursive: true, force: true, maxRetries: 4, retryDelay: 140 })
  }
}
