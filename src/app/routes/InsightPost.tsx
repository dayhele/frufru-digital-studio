import { useStudio } from '@/components/StudioPreferences'
import { ArrowLeft, Clock } from 'lucide-react'
import type { MDXContent } from 'mdx/types'
import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { buttonClasses } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { CoverArt } from '@/components/ui/CoverArt'
import { mdxComponents } from '@/components/mdx/mdxComponents'
import { getInsightBySlug, loadInsightBody } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { formatDate, formatInsightCategory } from '@/lib/format'
import { NotFound } from './NotFound'

export function InsightPostPage() {
  const { en } = useStudio()
  const { slug = '' } = useParams()
  const fetchPost = useCallback(() => getInsightBySlug(slug), [slug])
  const post = useCms(fetchPost, slug)
  const [Body, setBody] = useState<{ Content: MDXContent } | null>(null)
  const [bodyFailed, setBodyFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    setBody(null)
    setBodyFailed(false)
    loadInsightBody(slug).then(
      (Content) => {
        if (cancelled) return
        if (Content) setBody({ Content })
        else setBodyFailed(true)
      },
      () => {
        if (!cancelled) setBodyFailed(true)
      },
    )
    return () => {
      cancelled = true
    }
  }, [slug])


  if (post.status === 'ready' && !post.data) return <NotFound />
  if (post.status === 'error') {
    return <p role="alert" className="archive-page font-bold">{(en ? "Couldn’t load this article. Reload the page or go back to the blog." : "Não foi possível carregar o artigo. Recarregue a página ou volte aos Insights.")}</p>
  }
  if (post.status !== 'ready' || !post.data) {
    return <div aria-busy="true" className="min-h-screen bg-cream" />
  }

  const meta = post.data

  return (
    <article className="archive-page">
      <header className="article-column" data-scroll-reveal="">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone={meta.accent}>{formatInsightCategory(meta.category, en)}</Badge>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink/85">
            <Clock aria-hidden size={14} /> {meta.readingMinutes} {en ? "min read · Portuguese" : "min de leitura"}
          </span>
        </div>
        <h1 lang="pt-BR" className="mt-[var(--text-gap)] font-display text-4xl leading-[1.05] text-ink sm:text-6xl">{meta.title}</h1>
        <p lang="pt-BR" className="mt-[var(--text-gap)] font-accent italic text-2xl leading-snug text-ink">{meta.excerpt}</p>
        <p className="mt-[var(--text-gap)] text-sm font-semibold text-ink/85">
          <span lang="pt-BR">{meta.author.name} · {meta.author.role}</span> · <time dateTime={meta.publishedAt}>{formatDate(meta.publishedAt,en)}</time>
        </p>
      </header>

      <div data-scroll-reveal="card" className="article-column mt-[var(--section-gap)] aspect-[21/9] overflow-hidden rounded-2xl border-[3px] border-ink shadow-brutal-lg">
        <CoverArt cover={meta.cover} />
      </div>

      <div className="article-column article-body mt-[var(--section-gap)]">
        {Body ? (
          <div lang="pt-BR"><Body.Content components={mdxComponents} /></div>
        ) : bodyFailed ? (
          <p role="alert" className="font-bold">{(en ? "Article content unavailable. Reload to try again." : "O conteúdo deste artigo está indisponível. Recarregue a página para tentar novamente.")}</p>
        ) : (
          <p role="status" className="font-label text-xs">
            <span className="animate-blink">{(en ? "LOADING…" : "CARREGANDO…")}</span>
          </p>
        )}
        <ul aria-label="Tags" className="mt-[var(--section-gap)] flex flex-wrap gap-2 border-t-[3px] border-ink pt-[var(--section-gap)]">
          {meta.tags.map((tag) => (
            <li key={tag}>
              <Badge tone="cloud"><span lang="pt-BR">#{tag}</span></Badge>
            </li>
          ))}
        </ul>
      </div>
      <footer className="article-column mt-[var(--section-gap)]" data-scroll-reveal="">
        <Link to="/explorar/blog" className={buttonClasses({ variant: 'cream', size: 'sm' })}>
          <ArrowLeft aria-hidden size={16} /> {en ? "Back to the blog" : "Voltar ao Blog"}
        </Link>
      </footer>
    </article>
  )
}
