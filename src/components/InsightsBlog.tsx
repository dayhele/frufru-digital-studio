import { useStudio } from './StudioPreferences'
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Search, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { getInsightPosts } from '@/lib/cms/client'
import type { InsightPost } from '@/lib/cms/types'
import { useCms } from '@/lib/cms/useCms'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/format'
import { surfaceClass } from '@/lib/palette'
import { Badge } from './ui/Badge'
import { CoverArt } from './ui/CoverArt'
import { SectionHeading } from './ui/SectionHeading'

const postsPerPage = 3

function normalizeSearch(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

export function InsightsBlog() {
  const { en } = useStudio()
  const posts = useCms(getInsightPosts)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const searchInput = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const terms = normalizeSearch(query.trim()).split(/\s+/).filter(Boolean)
  const matches = posts.status === 'ready' ? posts.data.filter((post) => {
    const searchable = normalizeSearch([post.title, post.excerpt, post.category, ...post.tags].join(' '))
    return terms.every((term) => searchable.includes(term))
  }) : []
  const featured = matches.find((post) => post.featured)
  const ordered = featured ? [featured, ...matches.filter((post) => post !== featured)] : matches
  const pageCount = Math.ceil(ordered.length / postsPerPage)
  const currentPage = Math.min(page, Math.max(1, pageCount))
  const start = (currentPage - 1) * postsPerPage
  const [firstPost, ...rest] = ordered.slice(start, start + postsPerPage)

  function updateQuery(value: string) {
    setQuery(value)
    setPage(1)
  }

  function navigateToPage(next: number) {
    setPage(next)
    results.current?.focus({ preventScroll: true })
    results.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  return (
    <section
      id="insights"
      aria-labelledby="insights-title"
      className="archive-page"
    >
      <SectionHeading as="h1"
        id="insights-title"
        eyebrow="Blog"
        tone="pink"
        title={en ? "Studio notebook" : "Caderno do estúdio."}
        description={en ? "Design notes, creative processes and visual references. Articles are published in Portuguese." : "Notas sobre design, processos criativos e referências visuais do estúdio."}
      />

      <div role="search" className="mt-[var(--section-gap)] max-w-lg">
        <label htmlFor="blog-search" className="mb-1.5 block text-sm font-bold">
          {en ? 'Search the blog' : 'Buscar no blog'}
        </label>
        <div className="blog-search-field">
          <Search aria-hidden="true" size={19}/>
          <input id="blog-search" ref={searchInput} type="search" className="blog-search-input"
            value={query} onChange={(event) => updateQuery(event.target.value)}
            placeholder={en ? 'Title, topic or keyword' : 'Título, assunto ou palavra-chave'}
          />
          {query && (
            <button type="button" className="blog-search-clear" aria-label={en ? 'Clear search' : 'Limpar busca'}
              onClick={() => {
                updateQuery('')
                searchInput.current?.focus()
              }}>
              <X size={19} aria-hidden="true"/>
            </button>
          )}
        </div>
      </div>
      <p role="status" className="mt-[var(--text-gap)] text-sm font-semibold empty:sr-only">
        {posts.status === 'ready' && terms.length > 0 ? (
          matches.length === 0
            ? (en ? 'No articles found. Try a different term.' : 'Nenhum artigo encontrado. Tente outro termo.')
            : (en
              ? `${matches.length} ${matches.length === 1 ? 'article found' : 'articles found'}`
              : `${matches.length} ${matches.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}`)
        ) : null}
      </p>

      {posts.status === 'error' ? (
        <p role="alert" className="mt-[var(--section-gap)] font-bold">
          {(en ? "Articles could not be loaded." : "Não deu para carregar os artigos agora.")}
        </p>
      ) : null}

      <div ref={results} id="blog-results" tabIndex={-1} role="region" aria-label={en ? 'Blog articles' : 'Artigos do blog'} className={cn(
        'mt-[var(--section-gap)] grid gap-[var(--grid-gap)] empty:hidden',
        rest.length ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]' : 'max-w-2xl',
      )} aria-busy={posts.status === 'loading'}>
        {firstPost ? <PostCard post={firstPost} large /> : null}
        {rest.length > 0 && <div className="grid gap-[var(--grid-gap)]">
          {rest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>}
      </div>

      {pageCount > 1 && (
        <nav className="blog-pagination" aria-label={en ? 'Blog pages' : 'Páginas do blog'}>
          <button type="button" className="file-action" aria-controls="blog-results" disabled={currentPage === 1}
            onClick={() => navigateToPage(currentPage - 1)}>
            <ArrowLeft size={16} aria-hidden="true"/> {en ? 'Previous' : 'Anterior'}
          </button>
          <span role="status">{en ? `Page ${currentPage} of ${pageCount}` : `Página ${currentPage} de ${pageCount}`}</span>
          <button type="button" className="file-action" aria-controls="blog-results" disabled={currentPage === pageCount}
            onClick={() => navigateToPage(currentPage + 1)}>
            {en ? 'Next' : 'Próxima'} <ArrowRight size={16} aria-hidden="true"/>
          </button>
        </nav>
      )}
    </section>
  )
}

function PostCard({ post, large = false }: { post: InsightPost; large?: boolean }) {
  const { en } = useStudio()
  return (
    <article
      className={cn(
        'group relative flex overflow-hidden rounded-2xl border-[3px] border-ink brutal-card-press',
        surfaceClass[post.accent],
        large ? 'flex-col' : 'flex-col sm:flex-row',
      )}
    >
      <div
        className={cn(
          'shrink-0 overflow-hidden border-ink',
          large ? 'aspect-[16/9] border-b-[3px]' : 'aspect-[16/9] border-b-[3px] sm:aspect-auto sm:w-40 sm:border-b-0 sm:border-r-[3px]',
        )}
      >
        <CoverArt cover={post.cover} className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 bg-cream p-[var(--card-space)]">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={post.accent}>{post.category}</Badge>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/85">
            <Clock aria-hidden size={12} /> {post.readingMinutes} min · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt,en)}</time>
          </span>
        </div>
        <h2 className={cn('font-display leading-tight text-ink', large ? 'text-3xl sm:text-4xl' : 'text-xl')}>
          <Link lang="pt-BR" to={'/explorar/blog/' + post.slug} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h2>
        <p lang="pt-BR" className="text-lg leading-relaxed text-ink/85">{post.excerpt}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-ink">
          {en ? "Read article" : "Ler artigo"} <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  )
}
