import { useStudioLinks } from '@/hooks/useStudioLinks'
import { currentTool } from '@/lib/toolHosts'
import { ArrowLeft, ArrowRight, ChevronDown, Moon, Sun } from 'lucide-react'
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation } from 'react-router'
import { folders as discovery } from '@/lib/areas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useStudio } from './StudioPreferences'

const sections = [
  ['inicio', 'Início', 'Home'], ['sobre', 'Sobre', 'About'],
  ['projetos', 'Projetos', 'Projects'], ['servicos', 'Serviços', 'Services'],
  ['contato', 'Contato', 'Contact'],
]

const mobileHeaderQuery = window.matchMedia('(max-width: 47rem)')
const compactNavigationQuery = window.matchMedia('(max-width: 65rem)')

function subscribeToMobileHeader(update: () => void) {
  mobileHeaderQuery.addEventListener('change', update)
  return () => mobileHeaderQuery.removeEventListener('change', update)
}

const isMobileHeader = () => mobileHeaderQuery.matches

function subscribeToCompactNavigation(update: () => void) {
  compactNavigationQuery.addEventListener('change', update)
  return () => compactNavigationQuery.removeEventListener('change', update)
}

const isCompactNavigation = () => compactNavigationQuery.matches

function PortfolioNavigation({ mobile }: { mobile: boolean }) {
  const { en } = useStudio()
  const compact = useSyncExternalStore(subscribeToCompactNavigation, isCompactNavigation)
  const [active, setActive] = useState('inicio')
  useEffect(() => {
    function update() {
      const section = sections.filter(([id]) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= Math.min(200, innerHeight * .35)
      }).pop()
      setActive(section?.[0] ?? 'inicio')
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

  const primary = (
    <div className="main-navigation" key="primary">
      <button type="button" className="compact-nav" ref={navButton} aria-controls="primary-links" aria-expanded={open === 'nav'}
        aria-label={en ? 'Navigation' : 'Navegação'} onClick={() => setOpen(open === 'nav' ? null : 'nav')}>
        <span className="compact-nav-icon" aria-hidden="true"><span/><span/><span/></span>
      </button>
      <div id="primary-links" className="nav-pill" data-open={open === 'nav'} inert={compact && open !== 'nav'}>
        {sections.map(([id, pt, english]) => <Link key={id} to={'/#' + id}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setOpen(null)}><span>{en ? english : pt}</span></Link>)}
        {compact && <Link className="nav-explore-link" to="/explorar" onClick={() => setOpen(null)}>
          <b aria-hidden="true">✦</b><span>{en ? 'Explore' : 'Explorar'}</span><b aria-hidden="true">✦</b>
        </Link>}
      </div>
    </div>
  )
  const explore = <ExploreMenu key="explore" expanded={open === 'explore'} item={item} buttonRef={exploreButton}
    onToggle={() => setOpen(open === 'explore' ? null : 'explore')} onClose={() => setOpen(null)} />

  return <div className="header-center" ref={nav}>
    {compact && !mobile ? [explore, primary] : [primary, explore]}
  </div>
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
  const mobile = useSyncExternalStore(subscribeToMobileHeader, isMobileHeader)
  const reduced = usePrefersReducedMotion()
  const [cue, setCue] = useState<'waiting' | 'glint' | 'seen'>('waiting')

  useEffect(() => {
    if (!mobile || reduced || cue !== 'waiting') return
    function showCue() {
      if (window.scrollY >= 96) setCue('glint')
    }
    window.addEventListener('scroll', showCue, { passive: true })
    return () => window.removeEventListener('scroll', showCue)
  }, [mobile, reduced, cue])

  return (<div className="explore-wrap">
          <button ref={buttonRef} type="button" className="explore-toggle" aria-expanded={expanded} aria-controls="explore-panel"
            aria-label={label} onClick={() => { setCue('seen'); onToggle() }}>
            <b aria-hidden="true" data-glint={cue === 'glint'} onAnimationEnd={() => setCue('seen')}>✦</b><strong>{label}</strong>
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

function UtilityControls() {
  const { en, dark, setEnglish, setDark } = useStudio()
  return (
    <div className="header-tools">
      <button type="button" className="segmented" role="switch" aria-checked={dark}
        aria-label={en ? 'Dark mode' : 'Tema escuro'} onClick={() => setDark(!dark)}>
        <span aria-hidden="true"><Sun size={16}/></span>
        <span aria-hidden="true"><Moon size={16}/></span>
      </button>
      <button type="button" className="segmented" role="switch" aria-checked={en}
        aria-label={en ? 'Use English' : 'Usar inglês'} onClick={() => setEnglish(!en)}>
        <span aria-hidden="true">PT</span>
        <span aria-hidden="true">EN</span>
      </button>
    </div>
  )
}

export function TopNav() {
  const links = useStudioLinks()
  const { en } = useStudio()
  const { pathname } = useLocation()
  const archive = !!currentTool || pathname.startsWith('/explorar')
  const mobile = useSyncExternalStore(subscribeToMobileHeader, isMobileHeader)
  const controlsBeforeMenu = mobile && !archive
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (archive) return
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [archive])

  const controls = <UtilityControls key="header-tools"/>
  const navigation = archive
    ? <Link key="back" to={links.portfolio("/")} className="back-portfolio"><ArrowLeft size={17}/>{en ? 'Back to portfolio' : 'Voltar ao portfólio'}</Link>
    : <PortfolioNavigation key="portfolio-nav" mobile={mobile}/>

  return <header className={'studio-header ' + (archive ? 'archive-header' : 'portfolio-header')}
    data-scrolled={!archive && scrolled}>
    <nav className="site-shell studio-bar" aria-label={en ? 'Main navigation' : 'Navegação principal'}>
      <Link to={links.portfolio("/")} className="brand-lockup" aria-label="Frufru Digital Studio">
        <span><img src="/brand/wordmark.png" alt=""/><small>by @Dayhele</small></span>
      </Link>
      {controlsBeforeMenu ? [controls, navigation] : [navigation, controls]}
    </nav>
  </header>
}
