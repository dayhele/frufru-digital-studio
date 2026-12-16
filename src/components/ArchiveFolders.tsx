import { ArrowRight, Heart } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { folders } from '@/lib/areas'
import { getInsightPosts } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { ArchiveLab } from './ArchiveLab'
import { LeadForm } from './FooterConnect'
import { useStudio } from './StudioPreferences'
import { CoverArt } from './ui/CoverArt'

function BlogPreview() {
  const { en } = useStudio()
  const { data: posts } = useCms(getInsightPosts)
  const featured = posts?.find(post => post.featured) ?? posts?.[0]

  return (
    <div className="file-blog">
      <div className="file-entry" data-scroll-reveal="">
        <h2>{en ? 'Where do our ideas come from?' : 'De onde vêm as nossas ideias?'}</h2>
        <p>{en
          ? 'Open the Frufru notebook for the references that catch our eye, the questions that turn into experiments, and the design decisions that shape our work. Written in Portuguese.'
          : 'Abra o caderno do Frufru e descubra as referências que chamam a nossa atenção, as perguntas que viram experimentos e as escolhas que dão forma aos nossos projetos.'}</p>
        <Link className="file-action" to={folders[0].href}>
          {en ? 'Explore the blog' : 'Explorar o blog'}<ArrowRight size={17} aria-hidden="true"/>
        </Link>
      </div>
      <div className="file-photo" aria-hidden="true" data-scroll-reveal="card">
        {featured ? <CoverArt cover={featured.cover}/> : <img src="/brand/wordmark.png" alt=""/>}
      </div>
    </div>
  )
}

function NewsletterPreview() {
  const { en } = useStudio()

  return (
    <div className="archive-page file-newsletter">
      <header className="archive-intro" data-scroll-reveal="">
        <h2>{en ? 'Letters from the studio.' : 'Cartas do estúdio.'}</h2>
        <p>{en
          ? 'Get studio news and early access to upcoming texture and mockup packs, straight to your inbox.'
          : 'Receba novidades da bancada do estúdio e tenha acesso antecipado aos próximos packs de texturas e mockups.'}</p>
      </header>
      <div className="newsletter-actions">
        <LeadForm kind="newsletter"/>
        <Link className="file-action editions-action" to={folders[1].href + '#edicoes'} data-scroll-reveal="">
          {en ? 'Browse past issues' : 'Confira as edições anteriores'} <ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </div>
      <div className="file-photo file-postcard" aria-hidden="true" data-scroll-reveal="card">
        <div className="postcard-paper">
          <img src="/brand/mascot.png" alt=""/>
          <div className="postcard-address">
            <span className="postcard-stamp"><Heart size={18} strokeWidth={1.8}/></span>
            <span className="postcard-lines"/>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ArchiveFolders() {
  const { en } = useStudio()
  const [active, setActive] = useState(0)

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = folders.length - 1
    const destinations: Record<string, number> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }
    const next = destinations[event.key]
    if (typeof next !== 'number') return

    event.preventDefault()
    setActive(next)
    document.getElementById('tab-' + folders[next].slug)?.focus()
  }

  const panels = [<BlogPreview/>, <NewsletterPreview/>, <ArchiveLab preview/>]

  return (
    <div className="file-browser">
      <div className="folder-tabs" role="tablist" aria-label={en ? 'Archive folders' : 'Pastas do arquivo'}>
        {folders.map(({ slug, label, Icon }, index) => (
          <button key={slug} id={'tab-' + slug} type="button" role="tab" className={'folder-tab tab-' + slug}
            aria-selected={active === index} aria-controls={'preview-' + slug} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={event => changeTab(event, index)}>
            <span><Icon size={19} aria-hidden="true"/>{label}</span>
          </button>
        ))}
      </div>
      {folders.map(({ slug }, index) => (
        <div key={slug} id={'preview-' + slug} role="tabpanel" aria-labelledby={'tab-' + slug}
          className={'folder-surface surface-' + slug} hidden={active !== index}>
          <div className="folder-sheet">{panels[index]}</div>
        </div>
      ))}
    </div>
  )
}
