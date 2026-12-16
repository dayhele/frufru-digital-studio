import { ArrowLeft, ArrowRight, Compass, PanelsTopLeft, Pause, PenTool, Play, Shapes, SwatchBook } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useStudio } from './StudioPreferences'
import { CoverArt } from './ui/CoverArt'

const services = [
  {
    key: 'identity',
    tab: { pt: ['Identidade', 'visual'], en: ['Visual', 'identity'] },
    cover: { kind: 'generative', pattern: 'burst', background: 'butter', accent: 'pink', glyph: "◐", alt: '' },
    Icon: Shapes,
    pt: {
      title: 'Identidade visual',
      description: 'Para traduzir a personalidade da marca em um visual reconhecível em diferentes formatos.',
      deliverables: ['Logotipo e variações', 'Paleta, tipografia e elementos gráficos', 'Guia de uso e arquivos finais organizados'],
    },
    en: {
      title: 'Visual identity',
      description: 'For translating a brand’s personality into a look that’s recognisable across different formats.',
      deliverables: ['Primary logo and variations', 'Colour palette, typography and graphic elements', 'Brand guidelines and organised final files'],
    },
  },
  {
    key: 'visual-alignment',
    tab: { pt: ['Alinhamento', 'Visual'], en: ['Visual', 'Alignment'] },
    cover: { kind: 'generative', pattern: 'checker', background: 'cloud', accent: 'pink', glyph: "✦", alt: '' },
    Icon: SwatchBook,
    pt: {
      title: 'Alinhamento Visual',
      description: 'Para quem já tem uma identidade visual e quer saber como aplicar a marca com consistência no dia a dia.',
      deliverables: ['Ajustes e melhorias na aplicação da marca', 'Paleta de cores organizada', 'Capas de destaques e modelos de carrosséis', 'Guia prático de uso da marca'],
    },
    en: {
      title: 'Visual Alignment',
      description: 'For brands with an existing visual identity that need practical guidance on using it consistently.',
      deliverables: ['Refinements to how the brand is applied', 'Organised colour palette', 'Instagram Highlight covers and carousel templates', 'Practical brand usage guide'],
    },
  },
  {
    key: 'branding',
    tab: { pt: ['Branding'], en: ['Branding'] },
    cover: { kind: 'generative', pattern: 'orbit', background: 'pistachio', accent: 'cream', glyph: "✧", alt: '' },
    Icon: Compass,
    pt: {
      title: 'Branding',
      description: 'Para definir o que a marca representa, com quem ela conversa e como quer ser percebida.',
      deliverables: ['Pesquisa de público, contexto e referências', 'Posicionamento e personalidade da marca', 'Direção criativa para orientar o projeto'],
    },
    en: {
      title: 'Branding',
      description: 'For defining what a brand stands for, who it speaks to and how it wants to be perceived.',
      deliverables: ['Research into your audience, context and visual references', 'Brand positioning and personality', 'Creative direction to guide the project'],
    },
  },
  {
    key: 'web-product',
    tab: { pt: ['Sites e', 'apps'], en: ['Web &', 'Product'] },
    cover: { kind: 'generative', pattern: 'grid', background: 'cloud', accent: 'cream', glyph: "▤", alt: '' },
    Icon: PanelsTopLeft,
    pt: {
      title: 'Design digital',
      description: 'Crio interfaces para sites, apps e outros produtos digitais. Com um protótipo navegável, você pode experimentar como as telas funcionam antes do desenvolvimento.',
      deliverables: ['Design de páginas para sites e telas para apps', 'Protótipos navegáveis de sites e apps', 'Guia de estilo e ícones da interface'],
    },
    en: {
      title: 'Web and product design',
      description: 'From screen design to clickable prototypes for websites and apps, so you can explore the experience and test flows before implementation.',
      deliverables: ['Responsive page and screen design', 'Clickable website or app prototype', 'Interface style guide and icons'],
    },
  },
  {
    key: 'illustration',
    tab: { pt: ['Ilustração'], en: ['Illustration'] },
    cover: { kind: 'generative', pattern: 'blobs', background: 'pink', accent: 'butter', glyph: "✦", alt: '' },
    Icon: PenTool,
    pt: {
      title: 'Ilustração',
      description: 'Para contar uma história, explicar uma ideia ou dar personalidade a uma peça editorial, campanha ou produto.',
      deliverables: ['Pesquisa visual e esboços', 'Ilustrações sob medida', 'Arquivos finais nos formatos combinados'],
    },
    en: {
      title: 'Illustration',
      description: 'Custom illustrations to tell a story, explain an idea or give a publication, campaign or product its own character.',
      deliverables: ['Visual research and sketches', 'Custom illustrations', 'Final files in the agreed formats'],
    },
  },
] as const

function wrapTab(index: number) {
  return (index + services.length) % services.length
}

export function ServiceFolders() {
  const { en } = useStudio()
  const reducedMotion = usePrefersReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const tabStrip = useRef<HTMLDivElement>(null)
  const timer = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 47rem)').matches)
  const [hovered, setHovered] = useState(false)
  const [keyboardFocused, setKeyboardFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const playing = !reducedMotion && !(mobile && paused) && !keyboardFocused && inView && pageVisible

  useEffect(() => {
    const region = root.current
    if (!region) return
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= .18)
    }, { threshold: .18 })
    const visibilityChanged = () => setPageVisible(!document.hidden)
    const mobileQuery = window.matchMedia('(max-width: 47rem)')
    const viewportChanged = () => setMobile(mobileQuery.matches)

    observer.observe(region)
    document.addEventListener('visibilitychange', visibilityChanged)
    mobileQuery.addEventListener('change', viewportChanged)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibilityChanged)
      mobileQuery.removeEventListener('change', viewportChanged)
    }
  }, [])

  useEffect(() => {
    const duration = mobile ? 8 : hovered ? 14 : 7
    timer.current?.getAnimations()[0]?.updatePlaybackRate(8 / duration)
  }, [active, hovered, mobile, reducedMotion])

  useEffect(() => {
    const strip = tabStrip.current
    const tab = strip?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
    if (!strip || !tab) return

    const keepTabVisible = (behavior: ScrollBehavior) => {
      if (strip.scrollWidth <= strip.clientWidth) return
      const leftEdge = tab.offsetLeft - 4
      const rightEdge = tab.offsetLeft + tab.offsetWidth + 4
      const left = Math.min(leftEdge, Math.max(strip.scrollLeft, rightEdge - strip.clientWidth))
      if (left !== strip.scrollLeft) strip.scrollTo({ left, behavior })
    }
    keepTabVisible(reducedMotion ? 'instant' : 'smooth')
    const revealOnResize = () => keepTabVisible('instant')
    window.addEventListener('resize', revealOnResize)
    return () => window.removeEventListener('resize', revealOnResize)
  }, [active, reducedMotion])

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: wrapTab(index - 1),
      ArrowRight: wrapTab(index + 1),
      Home: 0,
      End: services.length - 1,
    }
    const next = destinations[event.key]
    if (typeof next !== 'number') return
    event.preventDefault()
    setActive(next)
    tabStrip.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus({ preventScroll: true })
  }

  return (
    <div className="service-folders" ref={root} data-scroll-reveal="card"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={event => setKeyboardFocused(event.target.matches(':focus-visible'))}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocused(false) }}>
      <div className="folder-tabs service-tabs" ref={tabStrip} role="tablist" aria-label={en ? 'Service categories' : 'Categorias de serviço'}>
        {services.map(({ key, Icon, tab }, index) => (
          <button key={key} id={'service-tab-' + key} type="button" role="tab"
            className="folder-tab" data-service={key} aria-selected={active === index}
            aria-controls={'service-panel-' + key} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={event => changeTab(event, index)}>
            <span className="service-tab-content"><Icon size={18} aria-hidden="true"/><span className="service-tab-label">{(en ? tab.en : tab.pt).join('\n')}</span></span>
          </button>
        ))}
      </div>
      <div className="folder-surface" data-service={services[active].key}>
        <div className="folder-sheet">
          <div className="service-panels">
            {services.map(({ key, cover, pt, en: english }, index) => {
              const { title, description, deliverables } = en ? english : pt
              const selected = active === index
              return (
                <div key={key} id={'service-panel-' + key} role="tabpanel" className="service-panel"
                  aria-labelledby={'service-tab-' + key} data-active={selected} aria-hidden={!selected}
                  inert={!selected} tabIndex={selected ? 0 : -1}>
                  <div className="service-panel-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <h4>{en ? 'Possible deliverables' : 'O que pode incluir'}</h4>
                    <ul>{deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul>
                  </div>
                  <div className="service-panel-art" aria-hidden="true">
                    <CoverArt cover={cover}/>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="service-carousel-controls" role="group" aria-label={en ? 'Service navigation' : 'Navegação dos serviços'}>
            <span className="service-carousel-index">{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
            {!reducedMotion && (
              <span className="service-timer" aria-hidden="true">
                <span ref={timer} key={active} data-playing={playing} onAnimationEnd={() => setActive(current => wrapTab(current + 1))}/>
              </span>
            )}
            <div className="service-carousel-buttons">
              {!reducedMotion && (
                <button type="button" className="service-playback"
                  aria-label={paused ? (en ? 'Resume automatic rotation' : 'Retomar rotação automática') : (en ? 'Pause automatic rotation' : 'Pausar rotação automática')}
                  onClick={() => setPaused(value => !value)}>
                  {paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
                </button>
              )}
              <button type="button" aria-label={en ? 'Previous service' : 'Serviço anterior'} onClick={() => setActive(current => wrapTab(current - 1))}>
                <ArrowLeft size={19} aria-hidden="true"/>
              </button>
              <button type="button" aria-label={en ? 'Next service' : 'Próximo serviço'} onClick={() => setActive(current => wrapTab(current + 1))}>
                <ArrowRight size={19} aria-hidden="true"/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
