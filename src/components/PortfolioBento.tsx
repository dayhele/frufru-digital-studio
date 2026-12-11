import { useStudio } from '@/components/StudioPreferences'
import { ArrowUpRight, Quote, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { getProjects, getSiteSettings } from '@/lib/cms/client'
import type { BentoSize, Discipline, Project, ProjectOrigin } from '@/lib/cms/types'
import { useCms } from '@/lib/cms/useCms'
import { cn } from '@/lib/cn'
import { surfaceClass } from '@/lib/palette'
import { scrollToSection } from '@/lib/scrollToSection'
import { Badge } from './ui/Badge'
import { Button, buttonClasses } from './ui/Button'
import { CoverArt } from './ui/CoverArt'
import { Modal } from './ui/Modal'
import { SectionHeading } from './ui/SectionHeading'
import { ArchivePagination } from './ui/ArchivePagination'

/** Células do bento: a grade tem 4 colunas no desktop e 2 no tablet. */
const bentoCell: Record<BentoSize, string> = {
  hero: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  tall: 'lg:row-span-2',
  wide: 'sm:col-span-2',
  standard: '',
}

const disciplineLabel: Record<Discipline, string> = {
  identidade: 'Identidade',
  embalagem: 'Embalagem',
  editorial: 'Editorial',
  digital: 'Digital',
}

const englishDiscipline = { todos: 'All', identidade: 'Identity', embalagem: 'Packaging', editorial: 'Editorial', digital: 'Digital' }

const filters: Array<{ value: Discipline | 'todos'; label: string }> = [
  { value: 'todos', label: 'Tudo' },
  { value: 'identidade', label: 'Identidade' },
  { value: 'embalagem', label: 'Embalagem' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'digital', label: 'Digital' },
]

const projectGroups = [
  { origin: 'client', pt: 'Projetos para clientes', en: 'Client work' },
  { origin: 'study', pt: 'Estudos e experimentos', en: 'Studies and experiments' },
] as const
const casesPerPage = 4

export function PortfolioBento() {
  const { en } = useStudio()
  const projects = useCms(getProjects)
  const settings = useCms(getSiteSettings)
  const behance = settings.data?.socials.find((social) => social.label.toLowerCase() === 'behance')
  const [filter, setFilter] = useState<Discipline | 'todos'>('todos')
  const [selectedGroup, setSelectedGroup] = useState<ProjectOrigin | null>(null)
  const [active, setActive] = useState<Project | null>(null)
  const [page, setPage] = useState(1)
  const caseList = useRef<HTMLUListElement>(null)

  const records = projects.status === 'ready' ? projects.data : []
  const group = selectedGroup ?? (records.some((project) => project.origin === 'client') ? 'client' : 'study')
  const groupProjects = records.filter((project) => (project.origin ?? 'study') === group)
  const visible = groupProjects.filter((project) => filter === 'todos' || project.disciplines.includes(filter))
  const pageCount = Math.ceil(visible.length / casesPerPage)
  const currentPage = Math.min(page, Math.max(1, pageCount))
  const start = (currentPage - 1) * casesPerPage
  const cases = visible.slice(start, start + casesPerPage)

  function navigateToPage(next: number) {
    setPage(next)
    caseList.current?.focus({ preventScroll: true })
    caseList.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  return (
    <section
      id="projetos"
      aria-labelledby="work-title"
      className="paper-dots relative"
    >
      <div className="site-shell">
        <div className="flex flex-wrap items-end justify-between gap-[var(--text-gap)]">
          <SectionHeading
            id="work-title"
            className="projects-intro"
            eyebrow={(en ? "Selected projects" : "01 · Trabalhos")}
            tone="pink"
            title={(en ? "Brands with a voice" : "marcas que não pedem licença")}
            description={en ? 'Design projects from Frufru, from client work to independent experiments. Case studies are in Portuguese.' : 'Projetos de design do Frufru, dos trabalhos para clientes aos experimentos autorais.'}
          />
        </div>

        <div role="group" aria-label={en ? 'Project type' : 'Tipo de projeto'} className="projects-groups" data-scroll-reveal="">
          {projectGroups.map(({ origin, pt, en: english }) => (
            <button key={origin} type="button" className="file-action" aria-pressed={group === origin}
              onClick={() => {
                if (group === origin) return
                setSelectedGroup(origin)
                setFilter('todos')
                setPage(1)
              }}>
              {en ? english : pt}
            </button>
          ))}
        </div>
        {group === 'study' && (
          <p className="mt-[var(--text-gap)] max-w-prose">
            {en ? 'Independent studies and fictional briefs for exploring design ideas. Any clients, metrics and testimonials in these cases are illustrative.' : 'Estudos autorais e briefings fictícios para experimentar ideias de design. Quando presentes, clientes, métricas e depoimentos são ilustrativos.'}
          </p>
        )}
        {groupProjects.length > 0 && (
          <div role="group" aria-label={(en ? "Filter by discipline" : "Filtrar por disciplina")} className="mt-[var(--text-gap)] flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => {
                  if (filter === f.value) return
                  setFilter(f.value)
                  setPage(1)
                }}
                className={cn(
                  'rounded-lg border-2 border-ink px-3 py-1.5 text-sm font-bold brutal-press-sm',
                  filter === f.value ? 'on-dark bg-ink text-cream' : 'bg-cream text-ink',
                )}
              >
                {en ? englishDiscipline[f.value] : f.label}
              </button>
            ))}
          </div>
        )}

        {projects.status === 'loading' ? (
          <div aria-busy="true" className="mt-[var(--section-gap)] grid auto-rows-[15rem] gap-[var(--grid-gap)] sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="rounded-2xl border-[3px] border-ink/30 bg-cloud/50" />
            ))}
          </div>
        ) : null}

        {projects.status === 'error' ? (
          <p role="alert" className="mt-[var(--section-gap)] font-bold">
            {(en ? "Projects could not load. Please reload the page." : "Não deu para carregar os trabalhos agora. Tente recarregar a página.")}
          </p>
        ) : null}

        {projects.status === 'ready' && visible.length === 0 && (
          <p role="status" className="mt-[var(--section-gap)]">
            {group === 'client' && groupProjects.length === 0
              ? (en ? 'No client projects have been published here yet.' : 'Ainda não há projetos para clientes publicados aqui.')
              : (en ? 'No projects match this selection.' : 'Nenhum projeto encontrado para esta seleção.')}
          </p>
        )}
        {projects.status === 'ready' && visible.length > 0 ? (
          <ul ref={caseList} id="project-cases" tabIndex={-1} aria-label={en ? 'Project cases' : 'Cases de projetos'}
            className="mt-[var(--section-gap)] grid grid-flow-row-dense auto-rows-[15rem] gap-[var(--grid-gap)] sm:grid-cols-2 lg:grid-cols-4">
            {cases.map((project) => (
              <li key={project.id} className={bentoCell[filter === 'todos' ? project.bentoSize : 'standard']} data-scroll-reveal="card">
                <ProjectCard project={project} onOpen={() => setActive(project)} />
              </li>
            ))}
          </ul>
        ) : null}
        <ArchivePagination page={currentPage} count={pageCount} controls="project-cases"
          label={en ? 'Project pages' : 'Páginas de projetos'} onChange={navigateToPage}/>
        {behance && (
          <div className="projects-behance" data-scroll-reveal="">
            <p>{en
              ? 'Explore more Frufru projects on Behance, from earlier work to recent creations.'
              : 'Confira mais projetos do Frufru no Behance, dos trabalhos antigos às criações mais recentes.'}</p>
            <a className="file-action" href={behance.url} target="_blank" rel="noreferrer">
              {en ? 'View on Behance' : 'Ver no Behance'} <ArrowUpRight size={17} aria-hidden="true"/>
              <span className="sr-only">{en ? ' (opens in a new tab)' : ' (abre em nova aba)'}</span>
            </a>
          </div>
        )}
        {visible.length > 0 && (
          <div className="projects-next-card" data-scroll-reveal="card">
            <h3 className="projects-next-title">
              <span>{en ? 'Your brand could be' : 'A sua marca pode ser'}</span>{' '}
              <em>{en ? 'our next case.' : 'o próximo case.'}</em>
            </h3>
            <a href="#contato" className="file-action">
              {en ? 'Discuss my project' : 'Contar meu projeto'} <ArrowUpRight size={17} aria-hidden="true"/>
            </a>
          </div>
        )}
      </div>

      <Modal open={active !== null} onClose={() => setActive(null)} labelledBy="case-title">
        {active ? <CaseStudy project={active} onClose={() => setActive(null)} /> : null}
      </Modal>
    </section>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { en } = useStudio()
  const isHero = project.bentoSize === 'hero'

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border-[3px] border-ink text-ink brutal-card-press',
        surfaceClass[project.accent],
      )}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden border-b-[3px] border-ink">
        <CoverArt
          cover={project.cover}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.disciplines.map((d) => (
            <Badge key={d} tone="cream">
              {en ? englishDiscipline[d] : disciplineLabel[d]}
            </Badge>
          ))}
        </div>
      </div>
      <div className="flex items-end justify-between gap-3 bg-cream p-4">
        <div>
          <h3 className={cn('font-display leading-tight text-ink', isHero ? 'text-3xl' : 'text-xl')}>
            {/* O botão estica sobre o cartão inteiro: um alvo grande, um único tab stop. */}
            <button
              type="button"
              onClick={onOpen}
              className="text-left after:absolute after:inset-0 after:content-['']"
              aria-haspopup="dialog"
            >
              {project.title}
            </button>
          </h3>
          {isHero || project.bentoSize === 'wide' ? (
            <p lang="pt-BR" className="mt-1 text-sm text-ink/85">{project.summary}</p>
          ) : null}
        </div>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-ink bg-pink shadow-brutal-sm"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </article>
  )
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const { en } = useStudio()
  return (
    <article className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl border-[3px] border-ink bg-cream shadow-brutal-lg">
      <p className="border-b-2 border-ink bg-butter px-5 py-3 text-sm font-bold">
        {project.origin === 'client'
          ? (en ? 'Client project' : 'Projeto para cliente')
          : (en ? 'Concept project in Portuguese · illustrative client, metrics and testimonial.' : 'Case demonstrativo · cliente, métricas e depoimento fictícios.')}
      </p>
      <header
        className={cn(
          'flex items-center justify-between gap-4 border-b-[3px] border-ink px-5 py-3',
          surfaceClass[project.accent],
        )}
      >
        <p className="font-label text-xs text-ink">
          CASE · {project.client.toUpperCase()} · {project.year}
        </p>
        <Button size="sm" variant="cream" onClick={onClose} aria-label={(en ? "Close case study" : "Fechar case")}>
          <X aria-hidden size={16} />
        </Button>
      </header>

      <div className="overflow-y-auto">
        <div className="aspect-[16/7] border-b-[3px] border-ink">
          <CoverArt cover={project.cover} />
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="case-title" className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              {project.title}
            </h2>
            <p className="mt-3 font-accent text-xl text-ink">{project.summary}</p>

            <h3 className="mt-8 font-label text-xs text-ink">{(en ? "THE CHALLENGE" : "O DESAFIO")}</h3>
            <p lang="pt-BR" className="mt-2 leading-relaxed text-ink">{project.challenge}</p>
            <h3 className="mt-6 font-label text-xs text-ink">{(en ? "THE SOLUTION" : "A SOLUÇÃO")}</h3>
            <p lang="pt-BR" className="mt-2 leading-relaxed text-ink">{project.solution}</p>

            {project.testimonial ? (
              <figure className="mt-8 rounded-2xl border-[3px] border-ink bg-butter p-5 shadow-brutal">
                <Quote aria-hidden size={22} />
                <blockquote className="mt-2 font-accent text-xl leading-snug text-ink">
                  {project.testimonial.quote}
                </blockquote>
                <figcaption className="mt-3 text-sm font-bold text-ink">
                  {project.testimonial.author} · <span className="font-medium">{project.testimonial.role}</span>
                </figcaption>
              </figure>
            ) : null}
          </div>

          <aside className="space-y-6">
            <dl className="grid grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border-[3px] border-ink bg-cloud p-3 shadow-brutal-sm">
                  <dt className="text-xs font-bold text-ink/85">{m.label}</dt>
                  <dd className="font-display text-3xl text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h3 className="font-label text-xs text-ink">{(en ? "DELIVERABLES" : "ENTREGAS")}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((d) => (
                  <li key={d}>
                    <Badge tone="pistachio">{d}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-label text-xs text-ink">{(en ? "PALETTE" : "PALETA")}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {project.palette.map((swatch) => (
                  <li key={swatch.hex} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-8 shrink-0 rounded-md border-2 border-ink"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-sm">
                      <span className="block font-bold">{swatch.name}</span>
                      <span className="font-mono text-xs">{swatch.hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {project.gallery.map((cover, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-xl border-[3px] border-ink">
                  <CoverArt cover={cover} />
                </div>
              ))}
            </div>

            <a
              href="#contato"
              onClick={(event) => {
                event.preventDefault()
                onClose()
                scrollToSection('contato')
              }}
              className={buttonClasses({ variant: 'pink', className: 'w-full' })}>
              {(en ? "Discuss a similar project" : "Quero um projeto assim")} <ArrowUpRight aria-hidden size={18} />
            </a>
          </aside>
        </div>
      </div>
    </article>
  )
}
