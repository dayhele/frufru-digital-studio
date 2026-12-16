import { useStudioLinks } from '@/hooks/useStudioLinks'
import { toolSlugs, type ToolSlug } from '@/lib/toolHosts'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { useStudio } from '@/components/StudioPreferences'
export { ArchiveFolders as ArchiveHome } from '@/components/ArchiveFolders'
export { ArchiveLab as LabIndex } from '@/components/ArchiveLab'
import { labTools } from '@/lib/labTools'
import { LeadForm } from '@/components/FooterConnect'
import { folders } from '@/lib/areas'
import { getNewsletterEditions } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import type { NewsletterEdition } from '@/lib/cms/types'
import { formatDate } from '@/lib/format'
import { NotFound } from './NotFound'

const Packaging = lazy(() => import('@/components/DesignLab').then(m => ({ default: m.PackagingShelf })))
const Mockups = lazy(() => import('@/components/DesignLab').then(m => ({ default: m.MockupGallery })))

function FolderNavigation() {
  const { en } = useStudio()
  return <nav className="folder-tabs" aria-label={en ? 'Archive folders' : 'Pastas do arquivo'}>
    {folders.map(({ label, Icon, href, slug }) => <NavLink key={slug} to={href} className={'folder-tab tab-' + slug}>
      <span><Icon size={19} aria-hidden="true"/>{label}</span>
    </NavLink>)}
  </nav>
}

export function ArchiveLayout() {
  const { pathname } = useLocation()
  const { en } = useStudio()
  const landing = pathname.replace(/\/$/,'') === '/explorar'
  return <div className="archive-desk">
    <div className="site-shell">
      {landing ? <Intro title={en ? 'Frufru archive.' : 'Arquivo Frufru.'}>
        {en ? 'Design writing, letters from the studio and tools for making things.' : 'Escritos sobre design, cartas do estúdio e ferramentas para criar.'}
      </Intro> : <Link className="archive-index" to="/explorar"><ArrowLeft size={15}/>{en ? 'Archive index' : 'Índice do arquivo'}</Link>}
      {landing ? <Outlet/> : <>
      <FolderNavigation />
      <div className={'folder-surface surface-' + (pathname.split('/')[2] || 'index')}><div key={pathname} className="folder-sheet"><Outlet/></div></div>
      </>}
    </div>
  </div>
}

function Intro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="archive-intro" data-scroll-reveal=""><h1>{title}</h1><p>{children}</p></header>
}

function EditionCard({ edition }: { edition: NewsletterEdition }) {
  const { en } = useStudio()
  return <li data-scroll-reveal=""><a href={edition.url}><time dateTime={edition.date}>{formatDate(edition.date,en)}</time>
    <strong lang={edition.language}>{edition.title}</strong><ArrowRight size={16}/></a></li>
}

export function NewsletterPage() {
  const { en } = useStudio()
  const { hash } = useLocation()
  const showEditions = hash === '#edicoes'
  const editions = useCms(getNewsletterEditions)
  return <div className="archive-page">
    <div className="letter-layout"><div><Intro title={en ? 'Letters from the studio.' : 'Cartas do estúdio.'}>
      {en ? 'Studio updates and early access to texture and mockup packs, delivered by email.' : 'Novidades do estúdio e acesso antecipado aos packs de texturas e mockups, por e-mail.'}
    </Intro></div>
    <div id="assinar" className="newsletter-actions">
      <LeadForm kind="newsletter"/>
      <Link className="file-action editions-action" to="#edicoes" aria-controls="edicoes" aria-expanded={showEditions} data-scroll-reveal="">
        {en ? 'Browse past issues' : 'Confira as edições anteriores'} <ArrowRight size={16} aria-hidden="true"/>
      </Link>
    </div></div>
    <section id="edicoes" className="edition-archive" aria-labelledby="edicoes-title" hidden={!showEditions}>
    <h2 id="edicoes-title" data-scroll-reveal="">{en ? 'Past issues' : 'Edições anteriores'}</h2>
    {editions.status === 'loading' ? <p role="status">{en ? 'Loading past issues…' : 'Carregando edições…'}</p>
      : editions.status === 'error' ? <p role="alert">{en ? 'Could not load the archive.' : 'Não foi possível carregar o arquivo.'}</p>
      : editions.data.length ? <ul>{editions.data.map(edition => <EditionCard key={edition.url} edition={edition}/>)}</ul>
      : <p>{en ? 'The first issue will appear here when it’s published.' : 'O arquivo começa com a publicação da primeira carta.'}</p>}</section>
  </div>
}

export function LegacyToolLink() {
  const { slug } = useParams()
  const { search, hash } = useLocation()
  const links = useStudioLinks()
  const known = toolSlugs.find(item => item === slug)
  const href = known ? links.tool(known) : undefined
  useEffect(() => {
    if (!href) return
    const target = new URL(href)
    new URLSearchParams(search).forEach((value,key) => {
      if (!target.searchParams.has(key)) target.searchParams.append(key,value)
    })
    target.hash = hash
    location.replace(target.href)
  }, [href, search, hash])
  return known ? null : <NotFound/>
}

export function ToolPage({ slug }: { slug: ToolSlug }) {
  const links = useStudioLinks()
  const { en } = useStudio()
  const tool = labTools.find(item => item.slug === slug)
  if (!tool) return <NotFound/>
  return <div className="archive-desk"><div className="site-shell folder-surface surface-lab"><div className="folder-sheet archive-page tool-page"><a href={links.portfolio("/explorar/lab")} className="archive-index"><ArrowLeft size={15}/> LAB & Tools</a>
    <Intro title={en ? tool.englishName : tool.name}>{en ? tool.en : tool.pt}</Intro>
    <Suspense fallback={<p role="status">{en ? 'Loading tool…' : 'Carregando ferramenta…'}</p>}>{slug === 'packaging-studio' ? <Packaging/> : <Mockups/>}</Suspense>
  </div></div></div>
}
