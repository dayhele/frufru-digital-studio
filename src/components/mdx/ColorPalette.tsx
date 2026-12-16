import { useStudio } from '@/components/StudioPreferences'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contrastRatio, wcagLevel } from '@/lib/contrast'
import { palette } from '@/lib/palette'

interface Swatch {
  name: string
  hex: string
}

interface ColorPaletteProps {
  title?: string
  colors: Swatch[]
}

/** Paleta clicável para artigos: copia o hex e mostra o contraste com o texto espresso. */
export function ColorPalette({ title = 'Paleta', colors }: ColorPaletteProps) {
  const { en } = useStudio()
  const [copied, setCopied] = useState<string | null>(null)
  const [copyError, setCopyError] = useState('')

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(null), 1600)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async (hex: string) => {
    setCopyError('')
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(hex)
    } catch {
      setCopied(null)
      setCopyError(en ? `Could not copy. Select ${hex} to copy it manually.` : `Não foi possível copiar. Selecione o código ${hex} e copie manualmente.`)
    }
  }

  return (
    <figure className="not-prose my-[var(--section-gap)] rounded-2xl border-[3px] border-ink bg-cream p-[var(--card-space)] shadow-brutal">
      <figcaption className="mb-[var(--text-gap)] flex items-center justify-between gap-3">
        <span lang="pt-BR" className="font-label text-xs text-ink">{title.toUpperCase()}</span>
        <span lang={en ? 'en' : undefined} className="text-xs font-semibold text-ink/85">{en ? 'Click to copy' : 'clique para copiar'}</span>
      </figcaption>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {colors.map((color) => {
          const ratio = contrastRatio(color.hex, palette.ink)
          return (
            <li key={color.hex}>
              <button
                type="button"
                onClick={() => copy(color.hex)}
                lang={en ? 'en' : undefined}
                aria-label={en ? `Copy hex code ${color.hex}` : `Copiar ${color.name}, ${color.hex}`}
                className="flex w-full flex-col overflow-hidden rounded-xl border-[3px] border-ink bg-cream text-left brutal-press-sm"
              >
                <span className="flex h-20 items-end p-2" style={{ backgroundColor: color.hex }}>
                  {/* A amostra de texto só aparece onde o contraste é legível. */}
                  {ratio >= 3 ? <span className="font-display text-2xl text-ink">Aa</span> : null}
                </span>
                <span className="border-t-[3px] border-ink p-2">
                  <span className="flex items-center justify-between text-sm font-bold text-ink">
                    <span lang="pt-BR">{color.name}</span>
                    {copied === color.hex ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />}
                  </span>
                  <span className="block font-mono text-xs text-ink">{color.hex}</span>
                  <span className="block text-xs text-ink/85">
                    {ratio.toFixed(1)}:1 {en ? "contrast with espresso" : "com espresso"} · {wcagLevel(ratio)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p lang={en ? 'en' : undefined} aria-live="polite" className={copyError ? 'mt-4 text-sm font-semibold' : 'sr-only'}>
        {copyError || (copied ? `${copied} ${en ? "copied" : "copiado"}` : '')}
      </p>
    </figure>
  )
}
