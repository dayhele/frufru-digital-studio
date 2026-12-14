import { MessagesSquare, PackageCheck, Palette, Presentation } from 'lucide-react'
import { useStudio } from './StudioPreferences'
import { CoverArt } from './ui/CoverArt'

const steps = [
  {
    Icon: MessagesSquare,
    tone: 'pink',
    pt: ['Primeiro papo', 'Conversamos sobre o que você precisa, suas preferências e o que vale evitar.'],
    en: ['First conversation', 'We talk about what you need, what you like and what to avoid.'],
  },
  {
    Icon: Palette,
    tone: 'butter',
    pt: ['Pesquisa e moodboard', 'Pesquiso o contexto e reúno referências para definirmos juntos a direção criativa.'],
    en: ['Research and moodboard', 'I research the context and gather references so we can choose a creative direction together.'],
  },
  {
    Icon: Presentation,
    tone: 'cloud',
    pt: ['Criação e prévia', 'Desenvolvo a proposta e compartilho uma prévia para alinharmos os ajustes.'],
    en: ['Creation and first review', 'I develop the proposal and share a preview so we can agree on any adjustments.'],
  },
  {
    Icon: PackageCheck,
    tone: 'pistachio',
    pt: ['Ajustes e entrega', 'Com a sua aprovação, refino os detalhes e entrego os materiais combinados.'],
    en: ['Refinement and delivery', 'Once you approve the proposal, I refine the details and deliver the agreed materials.'],
  },
] as const

export function AboutStudio() {
  const { en } = useStudio()

  return (
    <section id="sobre" className="studio-section about-studio" aria-labelledby="about-title">
      <div className="site-shell">
        <div className="about-intro">
          <div className="about-story" data-scroll-reveal="">
            <h2 id="about-title">{en ? 'Hi, I’m' : 'Oi, eu sou a'} <em>Dayhele.</em></h2>
            <p>{en
              ? 'Frufru is my independent design studio. I work with visual identity, art direction and digital design. I like finding what gives a brand a personality of its own and bringing it to life.'
              : 'O Frufru é meu estúdio independente. Trabalho com identidade visual, direção de arte e design digital. Gosto de descobrir o que dá personalidade a uma marca e transformar isso em algo que dá para ver, tocar e usar.'}</p>
            <p>{en
              ? 'My favourite part is watching a conversation turn into sketches and seeing the project take shape alongside the person who brought me the idea.'
              : 'Minha parte preferida é ver uma conversa virar rascunho e acompanhar o projeto ganhando forma junto com quem me trouxe a ideia.'}</p>
          </div>

          <div className="about-board" aria-hidden="true" data-scroll-reveal="card">
            <div className="about-cutout about-pattern">
              <CoverArt cover={{ kind: 'generative', pattern: 'checker', background: 'cream', accent: 'pink', alt: '' }}/>
            </div>
            <div className="about-cutout about-swatch">
              <i/><i/><i/><i/>
            </div>
            <div className="about-polaroid">
              <div className="about-polaroid-art">
                <img src="/brand/mascot.png" alt="" width={422} height={346} loading="lazy"/>
              </div>
              <img className="about-wordmark" src="/brand/wordmark.png" alt="" width={1024} height={196} loading="lazy"/>
            </div>
            <span className="about-spark">✦</span>
          </div>
        </div>

        <section className="about-frufru" aria-labelledby="frufru-title" data-scroll-reveal="card"
          onPointerMove={({ currentTarget, pointerType, clientX, clientY }) => {
            if (pointerType !== 'mouse') return
            const { left, top, width, height } = currentTarget.getBoundingClientRect()
            const x = (clientX - left) / width - 0.5
            const y = (clientY - top) / height - 0.5
            currentTarget.style.setProperty('--stamp-tilt-x', `${-y * 40}deg`)
            currentTarget.style.setProperty('--stamp-tilt-y', `${x * 44}deg`)
            currentTarget.style.setProperty('--stamp-roll', `${x * 28}deg`)
          }}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty('--stamp-tilt-x')
            currentTarget.style.removeProperty('--stamp-tilt-y')
            currentTarget.style.removeProperty('--stamp-roll')
          }}>
          <div className="about-frufru-paper">
            <div>
              <h3 id="frufru-title">{en ? 'What is' : 'O que é'} <em>frufru?</em></h3>
              <p>{en
                ? 'In Brazilian Portuguese, frufru is a little flourish that adds charm. In the studio, it might be an unexpected colour, a texture or a playful stroke. It’s a deliberate detail that makes a brand feel more like you.'
                : 'Frufru é aquele enfeite a mais que dá graça às coisas. No estúdio, ele pode aparecer numa cor inesperada, numa textura ou num traço brincalhão. É um detalhe escolhido com intenção, que faz a marca ter mais a sua cara.'}</p>
            </div>
            <div className="about-frufru-stamp-area">
              <div className="about-frufru-stamp">
                <span className="about-frufru-flag" aria-hidden="true"><i/></span>
                <span>{en ? 'Made in' : 'Feito no'} <strong>{en ? 'Brazil' : 'Brasil'}</strong></span>
              </div>
            </div>
          </div>
        </section>

        <div id="processo-criativo" className="about-principles">
          <h3 data-scroll-reveal="">{en ? 'What guides my work' : 'O que guia meu trabalho'}</h3>
          <p className="about-process-intro" data-scroll-reveal="">{en
            ? <>Every conversation helps us build <strong>something great together.</strong></>
            : <>Cada troca ajuda a gente a <strong>construir algo incrível juntos.</strong></>}</p>
          <ol className="about-steps" role="list">
            {steps.map(({ Icon, tone, pt, en: english }, index) => {
              const [title, description] = en ? english : pt
              return (
                <li key={tone} data-tone={tone} data-scroll-reveal="card">
                  <div className="about-step-header" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <Icon size={24}/>
                  </div>
                  <div className="about-step-copy">
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
