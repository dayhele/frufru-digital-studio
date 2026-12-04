import { FileText, FlaskConical, Mail } from 'lucide-react'

export const folders = [
  { label: 'Blog', slug: 'blog', Icon: FileText, href: '/explorar/blog' },
  { label: 'Newsletter', slug: 'newsletter', Icon: Mail, href: '/explorar/newsletter' },
  { label: 'LAB & Tools', slug: 'lab', Icon: FlaskConical, href: '/explorar/lab' },
] as const

/** Keep bookmarks from the earlier single-page and subdomain previews usable. */
export function restoreLegacyUrl() {
  const url = new URL(location.href)
  const hashes: Record<string,string> = { '#work': '/#projetos', '#contact': '/#contato', '#lab': '/explorar/lab',
    '#lab-packaging': '/explorar/lab/packaging-studio', '#lab-mockups': '/explorar/lab/mockups-psd',
    '#insights': '/explorar/blog', '#newsletter': '/explorar/newsletter' }
  const domain = import.meta.env.VITE_SITE_DOMAIN || 'frufrudigital.com'
  const legacyHost = ['lab','blog'].find(area => [area + '.' + domain, area + '.localhost'].includes(url.hostname))
  let path = url.pathname === '/' ? hashes[url.hash] : undefined
  if (/^\/(?:blog\/)?insights\//.test(url.pathname)) path = '/explorar/blog/' + url.pathname.split('/').pop()
  if (/^\/(lab|blog)\/?$/.test(url.pathname)) path = hashes[url.hash] || '/explorar' + url.pathname.replace(/\/$/, '')
  if (legacyHost) {
    url.hostname = url.hostname.endsWith('.localhost') ? 'localhost' : domain
    location.replace(new URL(path || '/explorar/' + legacyHost, url).href)
  } else if (path) {
    const next = new URL(path,url)
    next.search = url.search
    history.replaceState(history.state,'',next)
  }
}
