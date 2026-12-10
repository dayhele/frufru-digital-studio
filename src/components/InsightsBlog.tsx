import { useStudio } from './StudioPreferences'
import { ArrowUpRight, Clock } from 'lucide-react'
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

export function InsightsBlog() {
  const { en } = useStudio()
  const posts = useCms(getInsightPosts)
  const featured = posts.status === 'ready' ? (posts.data.find((p) => p.featured) ?? posts.data[0]) : undefined
  const rest = posts.status === 'ready' ? posts.data.filter((p) => p !== featured) : []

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

      {posts.status === 'error' ? (
        <p role="alert" className="mt-[var(--section-gap)] font-bold">
          {(en ? "Articles could not be loaded." : "Não deu para carregar os artigos agora.")}
        </p>
      ) : null}

      <div className="mt-[var(--section-gap)] grid gap-[var(--grid-gap)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]" aria-busy={posts.status === 'loading'}>
        {featured ? <PostCard post={featured} large /> : null}
        <div className="grid gap-[var(--grid-gap)]">
          {rest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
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
