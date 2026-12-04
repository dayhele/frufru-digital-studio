import { ArrowLeft, ArrowRight, Box, Layers } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router'
import { lazy, Suspense, type ReactNode } from 'react'
import { useStudio } from '@/components/StudioPreferences'
import { LeadForm } from '@/components/FooterConnect'
import { folders } from '@/lib/areas'
import { getInsightPosts, getNewsletterEditions, getSiteSettings } from '@/lib/cms/client'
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
    <div className="archive-wrap">
      {landing ? <Intro title={en ? 'The FruFru universe.' : 'O universo FruFru.'}>
        {en ? 'Ideas, references, discoveries and experiments from the studio.' : 'Um espaço para compartilhar ideias, referências, descobertas e experimentações criativas.'}
      </Intro> : <Link className="archive-index" to="/explorar"><ArrowLeft size={15}/>{en ? 'Archive index' : 'Índice do arquivo'}</Link>}
      <FolderNavigation />
      <div className={'folder-surface surface-' + (pathname.split('/')[2] || 'index')}><div key={pathname} className="folder-sheet"><Outlet/></div></div>
    </div>
  </div>
}

function Intro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="archive-intro"><h1>{title}</h1><p>{children}</p></header>
}

export function ArchiveHome() {
  const { en } = useStudio()
  const posts = useCms(getInsightPosts)
  const article = posts.data?.[0]
  return <div className="archive-page collection">
    <h2>{en ? 'From the archive' : 'Do arquivo'}</h2>
    {article && <Link to={'/explorar/blog/' + article.slug}><small>Blog</small><strong lang="pt-BR">{article.title}</strong><ArrowRight/></Link>}
    <Link to="/explorar/lab/packaging-studio"><small>LAB & Tools</small><strong>Packaging Studio</strong><ArrowRight/></Link>
    <Link to="/explorar/newsletter"><small>Newsletter</small><strong>{en ? 'Letters from the studio' : 'Cartas do estúdio'}</strong><ArrowRight/></Link>
  </div>
}

function EditionCard({ edition }: { edition: NewsletterEdition }) {
  const { en } = useStudio()
  return <li><a href={edition.url}><time dateTime={edition.date}>{formatDate(edition.date,en)}</time>
    <strong lang={edition.language}>{edition.title}</strong><ArrowRight size={16}/></a></li>
}

export function NewsletterPage() {
  const { en } = useStudio()
  const settings = useCms(getSiteSettings)
  const editions = useCms(getNewsletterEditions)
  return <div className="archive-page">
    <div className="letter-layout"><div><Intro title={en ? 'Letters from the studio.' : 'Cartas do estúdio.'}>
      {en ? 'Studio updates and early access to texture and mockup packs, delivered by email.' : 'Novidades do estúdio e acesso antecipado aos packs de texturas e mockups, por e-mail.'}
    </Intro><a className="text-link" href="#edicoes">{en ? 'Browse past editions' : 'Consultar edições anteriores'} ↓</a></div>
    {settings.data ? <LeadForm kind="newsletter" contactEmail={settings.data.email}/> : <p role="status">{settings.status === 'error' ? (en ? 'Subscription form unavailable.' : 'Formulário indisponível.') : (en ? 'Loading…' : 'Carregando…')}</p>}</div>
    <section id="edicoes" className="edition-archive"><h2>{en ? 'Previous editions' : 'Edições anteriores'}</h2>
    {editions.status === 'loading' ? <p role="status">{en ? 'Loading editions…' : 'Carregando edições…'}</p>
      : editions.status === 'error' ? <p role="alert">{en ? 'Could not load the archive.' : 'Não foi possível carregar o arquivo.'}</p>
      : editions.data.length ? <ul>{editions.data.map(edition => <EditionCard key={edition.url} edition={edition}/>)}</ul>
      : <p>{en ? 'The archive will open with the first published letter.' : 'O arquivo começa com a publicação da primeira carta.'}</p>}</section>
  </div>
}

const tools = [
  { slug: 'packaging-studio', name: 'Packaging Studio', Icon: Box, pt: 'Monte uma embalagem em 3D e exporte a faca em SVG.', en: 'Fold a box in 3D and export its dieline as SVG.' },
  { slug: 'mockups-psd', name: 'Mockups PSD', Icon: Layers, pt: 'Conheça os packs de mockups em preparação. Prévias disponíveis.', en: 'Preview the mockup packs in development. Downloads are forthcoming.' },
]

export function LabIndex() {
  const { en } = useStudio()
  return <div className="archive-page"><Intro title="LAB & Tools">{en ? 'Design tools and creative resources from the studio workbench.' : 'Ferramentas de design e recursos criativos da bancada do estúdio.'}</Intro>
    <div className="tool-cards">{tools.map(({slug,name,Icon,pt,en:english}) => <Link to={'/explorar/lab/' + slug} key={slug}>
      <div className="tool-art"><Icon size={58} strokeWidth={1.4}/></div><h2>{name}</h2><p>{en ? english : pt}</p><span>{en ? 'Open' : 'Abrir'} <ArrowRight size={16}/></span>
    </Link>)}</div></div>
}

export function ToolPage() {
  const { slug } = useParams()
  const { en } = useStudio()
  const tool = tools.find(item => item.slug === slug)
  if (!tool) return <NotFound/>
  return <div className="archive-page tool-page"><Link to="/explorar/lab" className="archive-index"><ArrowLeft size={15}/> LAB & Tools</Link>
    <Intro title={tool.name}>{en ? tool.en : tool.pt}</Intro>
    <Suspense fallback={<p role="status">{en ? 'Loading tool…' : 'Carregando ferramenta…'}</p>}>{slug === 'packaging-studio' ? <Packaging/> : <Mockups/>}</Suspense>
  </div>
}
