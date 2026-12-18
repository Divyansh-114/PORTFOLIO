import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite'
import github from './api/github.ts'
import leetcode from './api/leetcode.ts'
import contact from './api/contact.ts'
import type { Handler } from './server/http.ts'

function localEndpoints(): Plugin {
  const handlers: Record<string, Handler> = { '/api/github': github, '/api/leetcode': leetcode, '/api/contact': contact }
  function setup(middlewares: Connect.Server) {
    middlewares.use((request, response, next) => {
      const path = request.url?.split('?')[0]
      const handler = path ? handlers[path] : undefined
      if (typeof handler !== 'function') {
        if (path?.startsWith('/api/')) {
          response.writeHead(404, { 'Content-Type': 'application/json' }).end('{"error":"Endpoint not found."}')
          return
        }
        return next()
      }
      void Promise.resolve(handler(request, response)).catch(next)
    })
  }
  return {
    name: 'local-portfolio-endpoints',
    configureServer: server => setup(server.middlewares),
    configurePreviewServer(server) {
      setup(server.middlewares)
      const out = resolve(server.config.root, server.config.build.outDir)
      return () => {
        server.middlewares.use((request, response, next) => {
          const pathname = new URL(request.url || '/', 'http://localhost').pathname
          if (request.method !== 'GET' && request.method !== 'HEAD') return next()
          if (pathname.endsWith('.html') && existsSync(resolve(out, '.' + pathname))) return next()
          const accept = request.headers.accept || ''
          if (accept && !accept.includes('text/html') && !accept.includes('*/*')) return next()
          void readFile(resolve(out, '404.html')).then(page => {
            response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
            response.end(request.method === 'HEAD' ? undefined : page)
          }, next)
        })
      }
    },
  }
}

export default defineConfig(({ mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['GITHUB_TOKEN', 'LEETCODE_PROVIDER_URL', 'LEETCODE_PROVIDER_TOKEN', 'RESEND_API_KEY', 'CONTACT_FROM', 'CONTACT_ALLOWED_ORIGIN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN']) {
    if (process.env[key] === undefined && env[key]) process.env[key] = env[key]
  }
  return { appType: isPreview ? 'mpa' : 'spa', plugins: [react(), tailwind(), localEndpoints()] }
})
