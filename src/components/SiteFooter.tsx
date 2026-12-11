import { useStudioLinks } from '@/hooks/useStudioLinks'
import { currentTool } from '@/lib/toolHosts'
import { Link, useLocation } from 'react-router'
import { folders } from '@/lib/areas'
import { useStudio } from './StudioPreferences'

export function SiteFooter() {
  const links = useStudioLinks()
  const { en } = useStudio()
  const { pathname } = useLocation()
  const archive = !!currentTool || pathname.startsWith('/explorar')
  return <footer className="site-footer"><div className="site-shell" data-scroll-reveal="">
    <Link to={links.portfolio("/")}><img src="/brand/wordmark.png" width="130" alt="Frufru Digital Studio"/></Link>
    <nav aria-label={en ? 'Footer' : 'Rodapé'}>
      {archive ? <><Link to={links.portfolio("/")}>{en ? 'Portfolio' : 'Portfólio'}</Link>{folders.map(f => <Link to={links.portfolio(f.href)} key={f.slug}>{f.label}</Link>)}</> :
      <><Link to="/#projetos">{en ? 'Projects' : 'Projetos'}</Link><Link to="/#contato">{en ? 'Contact' : 'Contato'}</Link><Link to="/explorar">{en ? 'Explore' : 'Explorar'}</Link><Link to="/#inicio">{en ? 'Back to top' : 'Voltar ao topo'} ↑</Link></>}
    </nav>
    <small>© {new Date().getFullYear()} Frufru Digital Studio</small>
  </div></footer>
}
