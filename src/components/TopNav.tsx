import { useStudioLinks } from '@/hooks/useStudioLinks'
import { currentTool } from '@/lib/toolHosts'
import { ArrowLeft, ArrowRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { folders as discovery } from '@/lib/areas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useStudio } from './StudioPreferences'

const sections = [
  ['inicio', 'Início', 'Home'], ['sobre', 'Sobre mim', 'About me'],
  ['projetos', 'Projetos', 'Projects'], ['servicos', 'Serviços', 'Services'],
]


function PortfolioNavigation() {
  const { en } = useStudio()
  const [active, setActive] = useState('inicio')
  useEffect(() => {
    function update() {
      const ids = ['inicio','sobre','projetos','servicos','contato']
      const section = ids.filter(id => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= Math.min(200, innerHeight * .35)
      }).pop()
      setActive(section ?? 'inicio')
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return () => { window.removeEventListener('scroll',update); window.removeEventListener('resize',update) }
  },[])
  const [open, setOpen] = useState<'nav' | 'explore' | null>(null)
  const [item, setItem] = useState(0)
  const nav = useRef<HTMLDivElement>(null)
  const exploreButton = useRef<HTMLButtonElement>(null)
  const navButton = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (open === 'explore' || reduced) return
    const interval = setInterval(() => setItem(n => (n + 1) % discovery.length), 2700)
    return () => clearInterval(interval)
  }, [open, reduced])

  useEffect(() => {
    if (!open) return
    const outside = (event: Event) => {
      const wrapper = nav.current?.querySelector(open === 'nav' ? '.main-navigation' : '.explore-wrap')
      if (!wrapper?.contains(event.target as Node)) setOpen(null)
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(null)
        ;(open === 'nav' ? navButton : exploreButton).current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  return (<div className="header-center" ref={nav}>
        <div className="main-navigation">
          <button type="button" className="compact-nav" ref={navButton} aria-controls="primary-links" aria-expanded={open === 'nav'}
            aria-label={en ? 'Navigation' : 'Navegação'} onClick={() => setOpen(open === 'nav' ? null : 'nav')}>{open === 'nav' ? <X/> : <Menu/>}</button>
          <div id="primary-links" className="nav-pill" data-open={open === 'nav'}>
            {sections.map(([id, pt, english]) => <Link key={id} to={'/#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(null)}>{en ? english : pt}</Link>)}
            <UtilityControls mobile/>
          </div>
        </div>
        <ExploreMenu expanded={open === 'explore'} item={item} buttonRef={exploreButton}
          onToggle={() => setOpen(open === 'explore' ? null : 'explore')} onClose={() => setOpen(null)} />
      </div>)
}

function ExploreMenu({ expanded, item, buttonRef, onToggle, onClose }: {
  expanded: boolean
  item: number
  buttonRef: React.RefObject<HTMLButtonElement | null>
  onToggle: () => void
  onClose: () => void
}) {
  const { en } = useStudio()
  const orbitId = useId()
  const label = en ? 'Explore' : 'Explorar'
  return (<div className="explore-wrap">
          <button ref={buttonRef} type="button" className="explore-toggle" aria-expanded={expanded} aria-controls="explore-panel"
            aria-label={label} onClick={onToggle}>
            <b aria-hidden="true">✦</b><strong>{label}</strong>
            <svg className="explore-orbit" viewBox="0 0 72 72" aria-hidden="true">
              <defs><path id={orbitId} d="M 12 36 a 24 24 0 1 1 48 0 a 24 24 0 1 1 -48 0"/></defs>
              <text><textPath href={'#' + orbitId} startOffset="50%" textAnchor="middle" textLength={147} lengthAdjust="spacing">
                {label.toUpperCase() + ' • ' + label.toUpperCase() + ' •'}
              </textPath></text>
            </svg>
            <span className="explore-preview" aria-hidden="true">{discovery.map(({label, Icon}, i) =>
              <span key={label} data-visible={i === item}><Icon size={15}/>{label}</span>)}</span>
            <ChevronDown className="explore-chevron" size={15}/>
          </button>
          <div className="explore-panel" id="explore-panel" inert={!expanded} data-open={expanded}>
            <div><div className="explore-list">
              {discovery.map(({ label, Icon, href }) => <Link key={label} to={href} onClick={() => onClose()}>
                <span><Icon size={16}/></span>{label}<ArrowRight size={15}/>
              </Link>)}
              <Link to="/explorar" className="explore-all" onClick={() => onClose()}>{en ? 'Explore all' : 'Explorar tudo'} <ArrowRight size={14}/></Link>
            </div></div>
          </div>
        </div>)
}

function UtilityControls({ mobile = false }: { mobile?: boolean }) {
  const { en, dark, setEnglish, setDark } = useStudio()
  return (<div className={mobile ? 'header-tools mobile-header-tools' : 'header-tools'}>
        <div className="segmented" role="group" aria-label={en ? 'Appearance' : 'Aparência'}>
          <button type="button" aria-label={en ? 'Light mode' : 'Tema claro'} aria-pressed={!dark} onClick={() => setDark(false)}><Sun size={16}/></button>
          <button type="button" aria-label={en ? 'Dark mode' : 'Tema escuro'} aria-pressed={dark} onClick={() => setDark(true)}><Moon size={16}/></button>
        </div>
        <div className="segmented" role="group" aria-label={en ? 'Language' : 'Idioma'}>
          <button type="button" lang="pt" aria-pressed={!en} onClick={() => setEnglish(false)}>PT</button>
          <button type="button" lang="en" aria-pressed={en} onClick={() => setEnglish(true)}>EN</button>
        </div>
      </div>)
}

export function TopNav() {
  const links = useStudioLinks()
  const { en } = useStudio()
  const { pathname } = useLocation()
  const archive = !!currentTool || pathname.startsWith('/explorar')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (archive) return
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [archive])

  return <header className={'studio-header ' + (archive ? 'archive-header' : 'portfolio-header')}
    data-scrolled={!archive && scrolled}>
    <nav className="studio-bar" aria-label={en ? 'Main navigation' : 'Navegação principal'}>
      <Link to={links.portfolio("/")} className="brand-lockup" aria-label="FruFru Digital Studio">
        <span><img src="/brand/wordmark.png" alt=""/><small>by @Dayhele</small></span>
      </Link>
      {archive ? <Link to={links.portfolio("/")} className="back-portfolio"><ArrowLeft size={17}/>{en ? 'Back to portfolio' : 'Voltar ao portfólio'}</Link> : <PortfolioNavigation />}
      <UtilityControls />
    </nav>
  </header>
}
