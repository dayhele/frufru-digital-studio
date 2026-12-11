import type { ReactNode } from 'react'
import type { PaletteToken } from '@/lib/cms/types'
import { cn } from '@/lib/cn'
import { Badge } from './Badge'

interface SectionHeadingProps {
  as?: 'h1' | 'h2'
  id: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  tone?: PaletteToken
  className?: string
}

export function SectionHeading({ as: Heading = 'h2', id, eyebrow, title, description, tone = 'pistachio', className }: SectionHeadingProps) {
  return (
    <header className={cn('max-w-3xl', className)} data-scroll-reveal="">
      {eyebrow && <Badge tone={tone} pixel>{eyebrow}</Badge>}
      <Heading id={id} className={cn('font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl', eyebrow && 'mt-[var(--text-gap)]')}>
        {title}
      </Heading>
      {description ? <p className="mt-[var(--text-gap)] text-lg leading-relaxed text-ink">{description}</p> : null}
    </header>
  )
}
