import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useStudio } from '../StudioPreferences'

export function ArchivePagination({ page, count, label, controls, onChange }: {
  page: number
  count: number
  label: string
  controls: string
  onChange: (page: number) => void
}) {
  const { en } = useStudio()
  if (count <= 1) return null

  return (
    <nav className="archive-pagination" aria-label={label}>
      <button type="button" className="file-action" aria-controls={controls} disabled={page === 1}
        onClick={() => onChange(page - 1)}>
        <ArrowLeft size={16} aria-hidden="true"/> {en ? 'Previous' : 'Anterior'}
      </button>
      <span role="status">{en ? `Page ${page} of ${count}` : `Página ${page} de ${count}`}</span>
      <button type="button" className="file-action" aria-controls={controls} disabled={page === count}
        onClick={() => onChange(page + 1)}>
        {en ? 'Next' : 'Próxima'} <ArrowRight size={16} aria-hidden="true"/>
      </button>
    </nav>
  )
}
