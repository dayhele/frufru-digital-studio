import type { PaletteToken } from '@/lib/cms/types'

/** Paleta oficial. Fonte única para Canvas 2D, WebGL e SVG; o CSS usa os tokens de globals.css. */
export const palette = {
  cream: '#FFFAE8',
  ink: '#240C05',
  pink: '#FFA3B5',
  pistachio: '#D9D166',
  butter: '#FFC06B',
  cloud: '#A0C3D9',
} as const

export type PaletteName = keyof typeof palette

/** Classes literais (o Tailwind precisa enxergá-las inteiras no código). */
export const surfaceClass: Record<PaletteToken, string> = {
  cream: 'bg-cream',
  pink: 'bg-pink',
  pistachio: 'bg-pistachio',
  butter: 'bg-butter',
  cloud: 'bg-cloud',
}
