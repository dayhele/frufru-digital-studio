import { useStudio, StudioPreferences } from '@/components/StudioPreferences'
import './studio-hero.css'
import './archive.css'
import './scroll-reveal.css'
import './interactions.css'
import { PageMetadata } from './PageMetadata'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { SiteFooter } from '@/components/SiteFooter'
import { TopNav } from '@/components/TopNav'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useScrollReveal } from '@/hooks/useScrollReveal'

/** Rola até a âncora da URL (ou ao topo) a cada navegação. */
function useHashScroll() {
  const { pathname, hash } = useLocation()

  const previousPath = useRef(pathname)
  useEffect(() => {
    const changed = previousPath.current !== pathname
    previousPath.current = pathname
    if (!hash) {
      if (changed) document.getElementById('conteudo')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    let id: string
    try {
      id = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    let active = true
    let focused = false
    let height = document.body.scrollHeight
    const align = (correcting: boolean) => {
      if (!active) return
      const target = document.getElementById(id)
      if (!target) return
      target.scrollIntoView({ behavior: correcting ? 'instant' : 'auto' })
      if (!focused) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
        focused = true
      }
    }
    // O conteúdo lazy acima da âncora pode crescer depois da primeira rolagem.
    // Mantém a intenção da navegação, mas nunca disputa com a ação do visitante.
    const observer = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight
      if (nextHeight === height && focused) return
      height = nextHeight
      align(true)
    })
    const stop = () => {
      active = false
      observer.disconnect()
    }
    observer.observe(document.body)
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    for (const event of inputs) window.addEventListener(event, stop, { passive: true })
    const frame = requestAnimationFrame(() => align(false))
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      for (const event of inputs) window.removeEventListener(event, stop)
    }
  }, [pathname, hash])
}

export function RootLayout() {
  return <StudioPreferences><SiteLayout /></StudioPreferences>
}

function PageGradient() {
  const layer = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const element = layer.current
    if (!element || reduced) return

    const staticGradient = window.matchMedia('(max-width: 47rem), (hover: none) and (pointer: coarse)')
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    const paint = () => {
      frame = 0
      if (!pointer) return
      const { x, y } = pointer
      const target = document.elementFromPoint(x, y)
      const pattern = target?.closest('.studio-hero, .paper-dots, #contato, .studio-socials, .archive-desk')
      let visible = Boolean(pattern && !target?.closest('.archive-desk .folder-sheet'))
      if (pattern?.id === 'contato') {
        const { top, height } = pattern.getBoundingClientRect()
        const style = getComputedStyle(pattern)
        const start = parseFloat(style.getPropertyValue('--contact-pattern-start'))
        const end = parseFloat(style.getPropertyValue('--contact-pattern-end'))
        const offset = y - top
        visible = offset > start && offset < height * end / 100
      }
      element.toggleAttribute('data-outside-pattern', !visible)
      if (!visible) return
      element.style.setProperty('--glow-x', `${x}px`)
      element.style.setProperty('--glow-y', `${y}px`)
    }
    const schedule = () => {
      if (!staticGradient.matches && pointer && !frame) frame = requestAnimationFrame(paint)
    }
    const follow = ({ pointerType, clientX, clientY }: PointerEvent) => {
      if (staticGradient.matches || pointerType !== 'mouse') return
      pointer = { x: clientX, y: clientY }
      schedule()
    }
    const hide = () => {
      pointer = null
      element.setAttribute('data-outside-pattern', '')
    }
    const leave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && !event.relatedTarget) hide()
    }

    window.addEventListener('pointermove', follow, { passive: true })
    window.addEventListener('pointerout', leave, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('blur', hide)
      cancelAnimationFrame(frame)
      element.removeAttribute('data-outside-pattern')
      element.style.removeProperty('--glow-x')
      element.style.removeProperty('--glow-y')
    }
  }, [reduced])

  return <div ref={layer} className="site-gradient" aria-hidden="true"/>
}

function SiteLayout() {
  useHashScroll()
  const content = useRef<HTMLElement>(null)
  useScrollReveal(content)
  const { en } = useStudio()

  return (
    <>
      <PageMetadata/>
      <PageGradient/>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xl border-[3px] border-ink bg-butter px-4 py-2 font-bold text-ink shadow-brutal focus:translate-y-0"
      >
        {en ? 'Skip to content' : 'Pular para o conteúdo'}
      </a>
      <TopNav />
      <main ref={content} id="conteudo" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
