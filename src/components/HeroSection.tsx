import { ArrowDown, ArrowRight } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useStudio } from './StudioPreferences'

const words = {
  pt: ['autêntica', 'memorável', 'criativa', 'única', 'marcante'],
  en: ['authentic', 'memorable', 'creative', 'unique', 'distinctive'],
}

function WordSticker({ en }: { en: boolean }) {
  const list = words[en ? 'en' : 'pt']
  const reduced = usePrefersReducedMotion()
  const [word, setWord] = useState(list[0])
  useEffect(() => {
    let index = 0
    let count = list[0].length
    let deleting = true
    let timer: ReturnType<typeof setTimeout>
    setWord(list[0])
    if (reduced) return
    const step = () => {
      count += deleting ? -1 : 1
      setWord(list[index].slice(0, count))
      if (!count) {
        index = (index + 1) % list.length
        deleting = false
      } else if (count === list[index].length) {
        deleting = true
        timer = setTimeout(step, 2300)
        return
      }
      timer = setTimeout(step, deleting ? 55 : 95)
    }
    timer = setTimeout(step, 2300)
    return () => clearTimeout(timer)
  }, [list, reduced])
  return <span className="word-sticker"><span aria-hidden="true">{word}<i /></span><span className="sr-only">{list[0]}</span></span>
}

function StudioPaw({ en }: { en: boolean }) {
  const reduced = usePrefersReducedMotion()
  const button = useRef<HTMLButtonElement>(null)
  return <div className="paw-stage">
    <span className="paw-glint" aria-hidden="true">✦</span>
    <button ref={button} type="button" className="paw-button" aria-label={en ? 'High-five the cat paw' : 'Dar um toque na patinha'}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--tilt', ((event.clientX - rect.left) / rect.width * 12 - 6) + 'deg')
      }}
      onPointerLeave={() => button.current?.style.removeProperty('--tilt')}
      onClick={event => {
        if (!reduced) event.currentTarget.animate([
          { scale: '1' }, { scale: '1.05 .94', rotate: '-4deg', offset: .32 },
          { scale: '.98 1.025', rotate: '3deg', offset: .7 }, { scale: '1' },
        ], { duration: 480, easing: 'ease-in-out' })
      }}>
      <img src="/pata-frufru.webp" alt="" fetchPriority="high" draggable="false" />
    </button>
    <span className="paw-lines" aria-hidden="true"><i/><i/><i/></span>
  </div>
}

export function HeroSection() {
  const { en } = useStudio()
  return <section id="inicio" aria-labelledby="hero-title" className="studio-hero" lang={en ? 'en' : 'pt-BR'}>
    <div className="site-shell studio-hero-inner">
      <div className="hero-story">
        <h1 id="hero-title">{en ? 'Make your' : 'Deixe sua'}<br/>{en ? 'mark:' : 'marca:'}<br/><WordSticker en={en}/></h1>
        <p>{en ? <>Visual identities with personality.<br/>Creative direction with strategy, sensitivity<br className="wide-break"/> and intention in every detail.</> : <>Identidades visuais com personalidade.<br/>Direção criativa com estratégia, sensibilidade<br className="wide-break"/> e intenção em cada detalhe.</>}</p>
        <div className="hero-actions">
          <a href="#projetos">{en ? 'View projects' : 'Ver projetos'} <ArrowRight /></a>
          <a href="#contato">{en ? 'Let’s talk' : 'Vamos conversar'} <ArrowRight /></a>
        </div>
        <div className="service-strip"><i aria-hidden="true"/>{en ? 'VISUAL IDENTITY / ART DIRECTION / DIGITAL DESIGN' : 'IDENTIDADE VISUAL / DIREÇÃO DE ARTE / DESIGN DIGITAL'}</div>
      </div>
      <StudioPaw en={en}/>
    </div>
    <a className="section-scroll-cue hero-scroll" href="#projetos">{en ? 'Scroll to discover' : 'Role para descobrir'} <ArrowDown size={14} aria-hidden="true"/></a>
  </section>
}
