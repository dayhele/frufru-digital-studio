import { currentTool } from '@/lib/toolHosts'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useStudio } from '@/components/StudioPreferences'
import { getInsightPosts } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { pageInfo } from '@/lib/pageInfo'

export function PageMetadata() {
  const { pathname } = useLocation()
  const { en } = useStudio()
  const posts = useCms(getInsightPosts)
  useEffect(() => {
    const route = currentTool && pathname === '/' ? '/explorar/lab/' + currentTool : pathname
    const info = pageInfo(route,en,posts.data || [])
    document.title = info.title
    for (const [name,content] of Object.entries({ description: info.description, 'og:title': info.title, 'og:description': info.description, 'og:type': info.type, 'og:url': location.origin + pathname })) {
      const attribute = name.startsWith('og:') ? 'property' : 'name'
      const meta = document.head.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + name + '"]') || document.createElement('meta')
      meta.setAttribute(attribute,name)
      meta.content = content
      if (!meta.isConnected) document.head.append(meta)
    }
  },[pathname,en,posts.data])
  return null
}
