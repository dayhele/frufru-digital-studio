import { useStudio } from '@/components/StudioPreferences'
import { portfolioHref, toolUrl, type ToolSlug } from '@/lib/toolHosts'

export function useStudioLinks() {
  const { en, dark } = useStudio()
  function external(href: string) {
    if (href.startsWith('/')) return href
    const url = new URL(href)
    url.searchParams.set('lang', en ? 'en' : 'pt')
    url.searchParams.set('theme', dark ? 'dark' : 'light')
    return url.href
  }
  return {
    portfolio: (path: string) => external(portfolioHref(path)),
    tool: (slug: ToolSlug) => external(toolUrl(slug).href),
  }
}
