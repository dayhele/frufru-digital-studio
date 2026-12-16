import { ArrowRight } from 'lucide-react'
import { useStudioLinks } from '@/hooks/useStudioLinks'
import { labTools } from '@/lib/labTools'
import { buildDieline } from '@/lib/packaging/dieline'
import { useStudio } from './StudioPreferences'

const carton = buildDieline('tuck-end', { width: 60, height: 95, depth: 35 }, 3)

export function ArchiveLab({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? 'h2' : 'h1'
  const ToolHeading = preview ? 'h3' : 'h2'
  const links = useStudioLinks()
  const { en } = useStudio()

  return (
    <div className="archive-page">
      <header className={preview ? 'archive-intro file-lab-intro' : 'archive-intro'} data-scroll-reveal="">
        <div>
          <Heading>LAB &amp; Tools</Heading>
          <p>{en ? 'Design tools and creative resources from the studio workbench.' : 'Ferramentas de design e recursos criativos da bancada do estúdio.'}</p>
        </div>
        {preview && (
          <div className="file-photo file-blueprint" aria-hidden="true">
            <svg viewBox={`0 0 ${carton.width} ${carton.height}`}>
              <path d={carton.cut} fill="var(--paper)" stroke="currentColor" strokeWidth={2}/>
              <g fill="none" stroke="currentColor" strokeWidth={1.2} strokeDasharray="4 3">
                {carton.creases.map((line, index) => <line key={index} {...line}/>)}
              </g>
            </svg>
          </div>
        )}
      </header>
      <div className="tool-cards">
        {labTools.map(({ slug, name, englishName, Icon, pt, en: english }) => (
          <a href={links.tool(slug)} key={slug} data-scroll-reveal="card">
            <div className="tool-art"><Icon size={58} strokeWidth={1.4} aria-hidden="true"/></div>
            <ToolHeading className="tool-name">{en ? englishName : name}</ToolHeading>
            <p>{en ? english : pt}</p>
            <span>{en ? 'Open' : 'Abrir'} <ArrowRight size={16} aria-hidden="true"/></span>
          </a>
        ))}
      </div>
    </div>
  )
}
