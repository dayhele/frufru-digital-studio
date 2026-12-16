import { useStudioLinks } from '@/hooks/useStudioLinks'
import { useStudio } from '@/components/StudioPreferences'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { buttonClasses } from '@/components/ui/Button'

export function NotFound() {
  const links = useStudioLinks()
  const { en } = useStudio()
  return (
    <section className="not-found-page paper-dots">
      <div className="site-shell grid place-items-center">
        <div className="max-w-lg rounded-2xl border-[3px] border-ink bg-butter p-[var(--card-space)] text-center shadow-brutal-lg">
          <p className="font-label text-sm text-ink">{(en ? "ERROR 404" : "ERRO 404")}</p>
          <h1 className="mt-[var(--text-gap)] font-display text-4xl text-ink">{(en ? "Page not found" : "essa fase não existe")}</h1>
          <p className="mt-[var(--text-gap)] text-lg text-ink/85">{(en ? "The cat searched the whole galaxy and still couldn’t find this page." : "O gato procurou pela galáxia inteira e não achou esta página.")}</p>
          <Link to={links.portfolio("/")} className={buttonClasses({ variant: 'pink', className: 'mt-[var(--section-gap)]' })}>
            <ArrowLeft aria-hidden size={18} /> {(en ? "Back to the portfolio" : "Voltar ao início")}
          </Link>
        </div>
      </div>
    </section>
  )
}
