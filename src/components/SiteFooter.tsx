import { useStudioLinks } from '@/hooks/useStudioLinks'
import { currentTool } from '@/lib/toolHosts'
import { Link, useLocation } from 'react-router'
import { getSiteSettings } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { folders } from '@/lib/areas'
import { useStudio } from './StudioPreferences'

export function SiteFooter() {
  const links = useStudioLinks()
  const { en } = useStudio()
  const { pathname } = useLocation()
  const archive = !!currentTool || pathname.startsWith('/explorar')
  const settings = useCms(getSiteSettings)
  return <footer className="site-footer"><div>
    <Link to={links.portfolio("/")}><img src="/brand/wordmark.png" width="130" alt="FruFru Digital Studio"/></Link>
    <nav aria-label={en ? 'Footer' : 'Rodapé'}>
      {archive ? <><Link to={links.portfolio("/")}>{en ? 'Portfolio' : 'Portfólio'}</Link>{folders.map(f => <Link to={links.portfolio(f.href)} key={f.slug}>{f.label}</Link>)}</> :
      <><Link to="/#projetos">{en ? 'Projects' : 'Projetos'}</Link><Link to="/#contato">{en ? 'Contact' : 'Contato'}</Link><Link to="/explorar">{en ? 'Explore' : 'Explorar'}</Link><Link to="/#inicio">{en ? 'Back to top' : 'Voltar ao topo'} ↑</Link></>}
    </nav>
    {settings.data?.socials.map(s => <a key={s.url} href={s.url}>{s.label}</a>)}
    <small>© {new Date().getFullYear()} FruFru Digital Studio</small>
  </div></footer>
}
