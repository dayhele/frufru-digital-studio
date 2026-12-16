import { ChevronDown, FileText, Layers, Package, PanelsTopLeft } from 'lucide-react'
import type { MouseEvent } from 'react'
import { ServiceFolders } from './ServiceFolders'
import { useStudio } from './StudioPreferences'

function animateFaqToggle(event: MouseEvent<HTMLElement>) {
  const details = event.currentTarget.parentElement
  const answer = event.currentTarget.nextElementSibling
  if (!(details instanceof HTMLDetailsElement) || !(answer instanceof HTMLElement)
    || typeof answer.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  event.preventDefault()
  const opening = !details.open || details.hasAttribute('data-faq-closing')
  const height = details.open ? answer.offsetHeight : 0
  const opacity = details.open ? getComputedStyle(answer).opacity : 0
  const running = answer.getAnimations().find(animation => animation.id === 'faq-toggle')
  if (running) {
    running.onfinish = null
    running.cancel()
  }

  details.open = true
  details.toggleAttribute('data-faq-closing', !opening)
  const endHeight = opening ? answer.offsetHeight : 0
  const animation = answer.animate(
    [{ height: `${height}px`, opacity }, { height: `${endHeight}px`, opacity: opening ? 1 : 0 }],
    { duration: 320, easing: 'cubic-bezier(.22,.65,.3,1)', fill: 'both' },
  )
  animation.id = 'faq-toggle'
  animation.onfinish = () => {
    details.open = opening
    details.removeAttribute('data-faq-closing')
    animation.cancel()
  }
}

const timelines = [
  { pt: 'Branding ou identidade visual', en: 'Branding or visual identity', estimate: '4–6' },
  { pt: 'Design digital (sites e apps)', en: 'Digital design (websites and apps)', estimate: '4–8' },
  { pt: 'Ilustração avulsa', en: 'A single illustration', estimate: '2–3' },
  { pt: 'Peça avulsa simples', en: 'A simple one-off piece', estimate: '1–2' },
  { pt: 'Pacote para redes sociais ou kit de peças', en: 'Social media package or set of design assets', estimate: '2–4' },
] as const

const extras = [
  {
    key: 'social',
    Icon: PanelsTopLeft,
    pt: {
      title: 'Pacotes para redes sociais',
      description: 'Um kit visual para manter suas redes consistentes na rotina e nas campanhas.',
      items: ['Templates para feed e stories', 'Capas de destaques', 'Artes para campanhas e lançamentos'],
    },
    en: {
      title: 'Social media packages',
      description: 'A visual kit to keep your everyday social posts and campaigns consistent.',
      items: ['Feed and story templates', 'Highlight covers', 'Artwork for campaigns and launches'],
    },
  },
  {
    key: 'print',
    Icon: FileText,
    pt: {
      title: 'Papelaria e impressos',
      description: 'Peças para apresentar sua marca no atendimento, em eventos e no ponto de venda.',
      items: ['Cartões de visita e papelaria', 'Cardápios e materiais de ponto de venda', 'Flyers e folhetos'],
    },
    en: {
      title: 'Stationery and print',
      description: 'Print pieces for customer interactions, events and points of sale.',
      items: ['Business cards and stationery', 'Menus and point-of-sale materials', 'Flyers and leaflets'],
    },
  },
  {
    key: 'digital',
    Icon: Layers,
    pt: {
      title: 'Materiais digitais',
      description: 'Peças de comunicação para enviar, apresentar ou publicar.',
      items: ['Apresentações e PDFs', 'Layouts de newsletter', 'Banners e peças para anúncios'],
    },
    en: {
      title: 'Digital materials',
      description: 'Digital communications you can share, present or publish.',
      items: ['Presentations and PDFs', 'Newsletter layouts', 'Banners and ad graphics'],
    },
  },
  {
    key: 'packaging',
    Icon: Package,
    pt: {
      title: 'Embalagens e merch',
      description: 'Arte para o produto e para os itens que levam sua marca com ele.',
      items: ['Rótulos e etiquetas', 'Arte para caixas, sacolas e envoltórios', 'Aplicações em adesivos, ecobags e camisetas'],
    },
    en: {
      title: 'Packaging and merch',
      description: 'Artwork for product packaging and branded merchandise.',
      items: ['Labels and tags', 'Artwork for boxes, bags and wraps', 'Designs for stickers, tote bags and shirts'],
    },
  },
] as const

export function StudioServices() {
  const { en } = useStudio()
  const faqs = [
    {
      question: en ? 'How long does a project take?' : 'Qual é o prazo de um projeto?',
      answer: (
        <>
          <p>{en
            ? 'These estimates give you a rough idea of timing. After our first conversation, we’ll agree on a schedule that works for your project.'
            : 'Os prazos abaixo são aproximados e servem como ponto de partida. Depois do primeiro papo, alinhamos um cronograma para o seu projeto.'}</p>
          <dl className="service-timelines">
            {timelines.map(({ pt, en: english, estimate }) => (
              <div key={pt}>
                <dt>{en ? english : pt}</dt>
                <dd>{estimate} {en ? 'weeks' : 'semanas'}</dd>
              </div>
            ))}
          </dl>
          <p>{en
            ? 'Larger packages and artwork that depends on supplier specifications need a tailored schedule. We agree on the timeline and start date in the proposal. If you have a launch or event date in mind, let me know when we first talk.'
            : 'Pacotes maiores e peças que dependem de especificações de fornecedores têm prazo sob medida. Combinamos o cronograma e a data de início na proposta. Se você já tem um lançamento ou evento marcado, me avise no primeiro papo.'}</p>
        </>
      ),
    },
    {
      question: en ? 'How do we work together?' : 'Como a gente trabalha junto?',
      answer: <p>{en
        ? 'We start by talking through what you need. I research and put together a mood board so we can choose a direction together. Then I develop the proposal, share a preview for feedback and finalise the agreed materials after your approval.'
        : 'No primeiro papo, entendo o que você precisa. Depois de pesquisar, monto um moodboard para a gente escolher a direção juntos. A partir daí, desenvolvo a proposta, apresento uma prévia para ouvir seu feedback e finalizo os materiais depois da sua aprovação.'}</p>,
    },
    {
      question: en ? 'What is included in the proposal?' : 'O que fica definido na proposta?',
      answer: <p>{en
        ? 'Before we start, we agree on what I’ll deliver, the feedback and approval stages, the timeline and the cost. I organise the final materials in the formats you’ll need.'
        : 'Antes de começar, alinhamos as entregas, os momentos de revisão e aprovação, o cronograma e o investimento. No fim, organizo os materiais nos formatos que você vai usar.'}</p>,
    },
    {
      question: en ? 'Can I combine services or ask for a one-off project?' : 'Posso combinar serviços ou pedir uma entrega pontual?',
      answer: <p>{en
        ? 'Yes. We can pair a new visual identity with a set of social media templates, for example, or work on a single piece such as a presentation or label.'
        : 'Sim. Dá para combinar uma nova identidade visual com um kit para redes sociais, por exemplo, ou pedir uma peça avulsa, como uma apresentação ou um rótulo.'}</p>,
    },
    {
      question: en ? 'What should I send when requesting a package?' : 'O que preciso enviar para pedir um pacote?',
      answer: <p>{en
        ? 'Tell me which design assets you need, where they’ll be used and roughly how many versions you want. If you already have copy, photos or brand assets, mention them. We can work out the priorities together if you’re still deciding.'
        : 'Me conte quais peças você precisa, onde serão usadas e quantas versões imagina. Se já tiver textos, fotos ou identidade visual, vale mencionar. Se ainda estiver decidindo, definimos as prioridades juntos.'}</p>,
    },
  ]

  return (
    <section id="servicos" className="studio-section" aria-labelledby="services-title">
      <div className="site-shell">
        <h2 id="services-title" data-scroll-reveal="">{en ? 'Services' : 'Serviços'}</h2>
        <p className="services-intro" data-scroll-reveal="">{en
          ? 'From brand strategy to screens and illustrations, I design for the places where your project will be seen and used.'
          : 'Da estratégia de marca às telas e ilustrações, crio pensando em onde seu projeto vai ser visto e em quem vai usar.'}</p>
        <ServiceFolders />
        <section id="pacotes-servicos" className="service-extras" aria-labelledby="service-extras-title">
          <h3 id="service-extras-title" data-scroll-reveal="">{en ? 'Packages and one-off pieces' : 'Pacotes e peças avulsas'}</h3>
          <p className="services-intro" data-scroll-reveal="">{en
            ? 'Choose a coordinated set or ask for the individual pieces your project needs.'
            : 'Dá para montar um kit com peças que combinam entre si ou pedir só o que seu projeto precisa.'}</p>
          <ul className="service-extras-grid" role="list">
            {extras.map(({ key, Icon, pt, en: english }) => {
              const { title, description, items } = en ? english : pt
              return (
                <li key={key} data-extra={key} data-scroll-reveal="card">
                  <header className="service-card-heading">
                    <Icon size={25} aria-hidden="true"/>
                    <h4>{title}</h4>
                  </header>
                  <div className="service-card-body">
                    <p>{description}</p>
                    <p className="service-includes">{en ? 'Possible deliverables' : 'O que pode incluir'}</p>
                    <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
        <section id="faq-servicos" className="service-faq" aria-labelledby="services-faq-title">
          <h3 id="services-faq-title" data-scroll-reveal="">{en ? 'Frequently asked questions' : 'Perguntas frequentes'}</h3>
          <div className="service-faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question} data-scroll-reveal="">
                <summary onClick={animateFaqToggle}>{question}<ChevronDown size={19} aria-hidden="true"/></summary>
                <div className="service-faq-answer">
                  <div className="service-faq-copy">{answer}</div>
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
