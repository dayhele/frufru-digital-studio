import { ArrowDown, ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router'
import { folders } from '@/lib/areas'
import { useStudio } from './StudioPreferences'

export function NewsletterInvite() {
  const { en } = useStudio()

  return (
    <section id="newsletter-estudio" className="studio-section newsletter-invite" aria-labelledby="newsletter-title">
      <div className="site-shell" data-scroll-reveal="card">
        <span className="newsletter-invite-mark" aria-hidden="true"><Mail size={30}/></span>
        <div>
          <h2 id="newsletter-title">{en ? 'Letters from Frufru' : 'Cartas do Frufru'}</h2>
          <p>{en
            ? 'Notes from the studio and early access to texture and mockup packs, straight to your inbox.'
            : 'Novidades do estúdio e acesso antecipado aos packs de texturas e mockups, direto na sua caixa de entrada.'}</p>
        </div>
        <Link className="file-action" to={folders[1].href + '#assinar'}>
          {en ? 'Subscribe to the newsletter' : 'Assinar a newsletter'} <ArrowRight size={17} aria-hidden="true"/>
        </Link>
      </div>
      <p className="section-scroll-cue project-scroll-cue" data-scroll-reveal="">
        {en ? 'Explore the projects' : 'Conheça os projetos'}
        <ArrowDown size={14} aria-hidden="true"/>
      </p>
    </section>
  )
}
