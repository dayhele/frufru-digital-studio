import { useStudioLinks } from '@/hooks/useStudioLinks'
import { useStudio } from '@/components/StudioPreferences'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { buttonClasses } from '@/components/ui/Button'

export function NotFound() {
  const links = useStudioLinks()
  const { en } = useStudio()
  return (
    <section className="paper-dots grid min-h-[80vh] place-items-center px-4 pb-20 pt-36">
      <div className="max-w-lg rounded-2xl border-[3px] border-ink bg-butter p-8 text-center shadow-brutal-lg">
        <p className="font-label text-sm text-ink">{(en ? "ERROR 404" : "ERRO 404")}</p>
        <h1 className="mt-4 font-display text-4xl text-ink">{(en ? "Page not found" : "essa fase não existe")}</h1>
        <p className="mt-3 text-lg text-ink/85">{(en ? "This page could not be found in the archive." : "O gato procurou pela galáxia inteira e não achou esta página.")}</p>
        <Link to={links.portfolio("/")} className={buttonClasses({ variant: 'pink', className: 'mt-6' })}>
          <ArrowLeft aria-hidden size={18} /> {(en ? "Back to the portfolio" : "Voltar ao início")}
        </Link>
      </div>
    </section>
  )
}
