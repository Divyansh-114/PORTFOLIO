import type { IncomingMessage, ServerResponse } from 'node:http'

export type Handler = (request: IncomingMessage, response: ServerResponse) => Promise<void> | void

export function json(response: ServerResponse, status: number, data: unknown, cache = 'no-store') {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' })
  response.end(JSON.stringify(data))
}

export function allow(request: IncomingMessage, response: ServerResponse, ...methods: string[]) {
  if (request.method && methods.includes(request.method)) return true
  response.setHeader('Allow', methods.join(', '))
  json(response, 405, { error: 'Method not allowed.' })
  return false
}

export function upstream(url: string, options?: RequestInit) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(6500) })
}

export async function readJson(request: IncomingMessage, maximumBytes: number): Promise<unknown> {
  if (Number(request.headers['content-length']) > maximumBytes) throw new Error('Request too large')
  const body = (request as IncomingMessage & { body?: unknown }).body
  if (body !== undefined) {
    const raw = typeof body === 'string' ? body : JSON.stringify(body)
    if (Buffer.byteLength(raw) > maximumBytes) throw new Error('Request too large')
    return JSON.parse(raw) as unknown
  }
  const buffers: Buffer[] = []
  let bytes = 0
  // Preserve the connection long enough to return a JSON error if the limit is exceeded.
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    bytes += buffer.length
    if (bytes > maximumBytes) throw new Error('Request too large')
    buffers.push(buffer)
  }
  return JSON.parse(Buffer.concat(buffers).toString('utf8')) as unknown
}
