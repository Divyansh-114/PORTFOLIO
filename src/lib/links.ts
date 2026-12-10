export function externalUrl(value?: string, host?: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password) return undefined
    if (host && url.hostname !== host) return undefined
    return url.href
  } catch {
    return undefined
  }
}

export function localAsset(value?: string) {
  return value && /^\/(?:images|resume|certificates)\/[\w./-]+$/.test(value) && !value.split('/').includes('..') ? value : undefined
}
