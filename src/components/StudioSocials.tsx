import { ArrowUpRight } from 'lucide-react'
import type { SocialLink } from '@/lib/cms/types'
import { useStudio } from './StudioPreferences'

const socialIcons = new Map([
  ['Instagram', <>
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </>],
  ['Behance', <path d="M3 5h5.5a3.5 3.5 0 0 1 0 7H3m5.5 0a3.5 3.5 0 0 1 0 7H3V5m13 2h5m-6 8h7a3.5 3.5 0 0 0-7 0v1a3.5 3.5 0 0 0 6.5 1.8"/>],
  ['LinkedIn', <>
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M7.5 11v6m4 0v-6m0 2.5a2.5 2.5 0 0 1 5 0V17"/>
    <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none"/>
  </>],
])

export function StudioSocials({ socials }: { socials: SocialLink[] }) {
  const { en } = useStudio()
  if (!socials.length) return null

  return (
    <section id="redes" className="studio-section studio-socials" aria-labelledby="studio-socials-title">
      <div className="site-shell">
        <h2 id="studio-socials-title" data-scroll-reveal="">
          {en ? 'Follow Frufru Digital Studio on social media' : 'Siga a Frufru Digital Studio nas redes'}
        </h2>
        <ul className="social-cards" role="list">
          {socials.map(({ label, handle, url }) => {
            const icon = socialIcons.get(label)
            return (
              <li key={url} data-scroll-reveal="card">
                <a href={url} data-network={label.toLowerCase()} target="_blank" rel="noreferrer">
                  <span className="social-mark" aria-hidden="true">
                    {icon ? (
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                    ) : <ArrowUpRight size={36}/>}
                  </span>
                  <span className="social-profile">
                    <strong>{label}</strong>
                    <span>{handle}</span>
                  </span>
                  <ArrowUpRight className="social-arrow" size={20} aria-hidden="true"/>
                  <span className="sr-only">{en ? ' (opens in a new tab)' : ' (abre em nova aba)'}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
