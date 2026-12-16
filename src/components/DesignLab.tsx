import { useStudioLinks } from '@/hooks/useStudioLinks'
import { useStudio } from '@/components/StudioPreferences'
import { Link } from 'react-router'
import { Bell, Download, FileArchive, Layers, Printer, Ruler, Sparkles } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { getPackagingTemplates, getPsdMockups } from '@/lib/cms/client'
import type { MockupCategory, PsdMockup } from '@/lib/cms/types'
import { useCms } from '@/lib/cms/useCms'
import { cn } from '@/lib/cn'
import { Badge } from './ui/Badge'
import { buttonClasses } from './ui/Button'
import { CoverArt } from './ui/CoverArt'


// A ferramenta 3D só é baixada na página individual do Packaging Studio.
const PackagingStudio = lazy(() => import('./lab/PackagingStudio'))

const categoryLabel: Record<MockupCategory, string> = {
  embalagem: 'Embalagem',
  papelaria: 'Papelaria',
  impresso: 'Impresso',
  bebida: 'Bebida',
}

const englishCategory = { embalagem: 'Packaging', papelaria: 'Stationery', impresso: 'Print', bebida: 'Beverages' }
const numberFormat = { en: new Intl.NumberFormat('en'), pt: new Intl.NumberFormat('pt-BR') }

/* ───────────────────────── A · Mockups PSD ───────────────────────── */

export function MockupGallery() {
  const { en } = useStudio()
  const mockups = useCms(getPsdMockups)
  const [category, setCategory] = useState<MockupCategory | 'todos'>('todos')

  const categories =
    mockups.status === 'ready' ? Array.from(new Set(mockups.data.map((m) => m.category))) : []
  const visible =
    mockups.status === 'ready'
      ? mockups.data.filter((m) => category === 'todos' || m.category === category)
      : []

  return (
    <div id="lab-mockups" aria-labelledby="lab-mockups-title" role="region" className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-[var(--text-gap)] border-b-[3px] border-ink pb-[var(--text-gap)]" data-scroll-reveal="">
        <div>
          <h2 id="lab-mockups-title" className="font-display text-3xl text-ink sm:text-4xl">
            {(en ? "PSD mockup gallery" : "Galeria de mockups PSD")}
          </h2>
          <p className="mt-[var(--text-gap)] max-w-xl text-ink/85">
            {(en ? "Preview upcoming mockup packs. Cover images and specifications are illustrative. PSD and ZIP files are not yet available." : "Prévia demonstrativa de packs em preparação. Capas e especificações são ilustrativas; os arquivos PSD/ZIP ainda não foram publicados.")}
          </p>
        </div>
        <div role="group" aria-label={(en ? "Filter mockups by category" : "Filtrar mockups por categoria")} className="flex flex-wrap gap-2">
          {(['todos', ...categories] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={cn(
                'rounded-lg border-2 border-ink px-3 py-1.5 text-sm font-bold brutal-press-sm',
                category === value ? 'on-dark bg-ink text-cream' : 'bg-cream text-ink',
              )}
            >
              {value === 'todos' ? (en ? "All" : "Todos") : (en ? englishCategory : categoryLabel)[value]}
            </button>
          ))}
        </div>
      </div>

      {mockups.status === 'error' ? (
        <p role="alert" className="mt-[var(--section-gap)] font-bold">
          {(en ? "Could not load the mockup catalogue." : "Não deu para carregar os mockups agora.")}
        </p>
      ) : null}

      <ul className="mt-[var(--section-gap)] grid gap-[var(--grid-gap)] sm:grid-cols-2 lg:grid-cols-3" aria-busy={mockups.status === 'loading'}>
        {visible.map((mockup) => (
          <li key={mockup.id} data-scroll-reveal="card">
            <MockupCard mockup={mockup} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function MockupCard({ mockup }: { mockup: PsdMockup }) {
  const links = useStudioLinks()
  const { en } = useStudio()
  const titleId = `mockup-${mockup.slug}`
  const { width, height } = mockup.dimensions
  const translation = en ? mockup.en : undefined
  const { title, description, license } = translation ?? mockup
  const cover = translation ? { ...mockup.cover, alt: translation.coverAlt } : mockup.cover
  const format = numberFormat[en ? 'en' : 'pt']
  const contentLang = translation ? 'en' : 'pt-BR'

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col overflow-hidden rounded-2xl border-[3px] border-ink bg-cream shadow-brutal"
    >
      <div className="relative aspect-[4/3] border-b-[3px] border-ink">
        <div lang={contentLang} className="h-full"><CoverArt cover={cover} /></div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge tone="cream">{(en ? englishCategory : categoryLabel)[mockup.category]}</Badge>
          {mockup.isNew ? (
            <Badge tone="pink" pixel>
              <Sparkles aria-hidden size={10} /> {(en ? "NEW" : "NOVO")}
            </Badge>
          ) : null}
        </div>
        <Badge tone="pistachio" pixel className="absolute bottom-3 right-3">
          PSD
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-[var(--card-space)]">
        <h3 id={titleId} lang={contentLang} className="font-display text-xl leading-tight text-ink">
          {title}
        </h3>
        <p lang={contentLang} className="mt-2 text-sm leading-relaxed text-ink/85">{description}</p>

        <ul aria-label={(en ? "File specifications" : "Especificações do arquivo")} className="mt-4 flex flex-wrap gap-2">
          <li>
            <Badge tone="pistachio">
              <Layers aria-hidden size={12} /> {mockup.smartObjectLayers} smart objects
            </Badge>
          </li>
          <li>
            <Badge tone="pistachio">
              <Printer aria-hidden size={12} /> {mockup.dpi} {(en ? "dpi · print" : "dpi · impressão")}
            </Badge>
          </li>
          <li>
            <Badge tone="cloud">
              <Ruler aria-hidden size={12} /> {format.format(width)} × {format.format(height)} px
            </Badge>
          </li>
          <li>
            <Badge tone="butter">
              <FileArchive aria-hidden size={12} /> ZIP · {mockup.fileSizeMb} MB
            </Badge>
          </li>
        </ul>

        <p className="mt-4 text-xs font-semibold text-ink/85">{(en ? "Licence:" : "Licença:")} <span lang={contentLang}>{license}</span></p>

        <div className="mt-auto pt-5">
          {mockup.download.status === 'available' ? (
            <a
              href={mockup.download.url}
              download
              className={buttonClasses({ variant: 'pistachio', className: 'w-full' })}
              aria-label={en ? `Download ${title} ZIP` : `Baixar ZIP do mockup ${title}`}
            >
              <Download aria-hidden size={18} /> {(en ? "Download ZIP" : "Baixar ZIP")}
            </a>
          ) : (
            <Link
              to={links.portfolio("/explorar/newsletter")}
              className={buttonClasses({ variant: 'butter', className: 'w-full' })}
              aria-label={en ? `Notify me when ${title} is released` : `Avise-me quando o mockup ${title} for publicado`}
            >
              <Bell aria-hidden size={18} /> {(en ? "Coming soon · notify me" : "Em breve · me avise")}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

/* ───────────────────────── B · Packaging Studio ───────────────────────── */

export function PackagingShelf() {
  const { en } = useStudio()
  const templates = useCms(getPackagingTemplates)

  return (
    <div
      id="lab-packaging"
      role="region"
      aria-label="Packaging Studio"
      className="scroll-mt-28"
    >
      <div>
        {templates.status === 'ready' ? (
          <Suspense fallback={<StudioSkeleton />}>
            <PackagingStudio templates={templates.data} />
          </Suspense>
        ) : templates.status === 'error' ? (
          <p role="alert" className="font-bold">{(en ? "Could not load the structures. Reload to try again." : "Não foi possível carregar as estruturas. Recarregue a página para tentar novamente.")}</p>
        ) : (
          <StudioSkeleton />
        )}
      </div>
    </div>
  )
}

function StudioSkeleton() {
  const { en } = useStudio()
  return (
    <div
      role="status"
      className="grid min-h-[28rem] place-items-center rounded-2xl border-[3px] border-ink bg-cream shadow-brutal"
    >
      <span className="font-label text-xs text-ink">
        <span className="animate-blink">{(en ? "LOADING STUDIO…" : "CARREGANDO ESTÚDIO…")}</span>
      </span>
    </div>
  )
}
