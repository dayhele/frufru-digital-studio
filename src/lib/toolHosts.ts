export const toolSlugs = ['packaging-studio', 'mockups-psd'] as const
export type ToolSlug = typeof toolSlugs[number]

const host = location.hostname
const local = host === 'localhost' || host.endsWith('.localhost') || host === '127.0.0.1' || host === '[::1]'
const base = local ? 'localhost' : (import.meta.env.VITE_SITE_DOMAIN || 'frufrudigital.com')
export const currentTool = toolSlugs.find(slug => host === slug + '.' + base)

export function toolUrl(slug: ToolSlug) {
  const url = new URL('/', location.href)
  url.hostname = slug + '.' + base
  return url
}

export function portfolioHref(path: string) {
  if (!currentTool) return path
  const url = new URL(path, location.origin)
  url.hostname = base
  return url.href
}
